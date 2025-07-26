import { useState } from 'react';
import { useLocation } from 'wouter';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { Link } from 'wouter';
import { Logo } from '@/components/ui/logo';
import { FaGoogle } from 'react-icons/fa';

const registerSchema = z.object({
  username: z.string().min(3, {
    message: 'O nome de usuário deve ter pelo menos 3 caracteres',
  }),
  password: z.string().min(6, {
    message: 'A senha deve ter pelo menos 6 caracteres',
  }),
  confirmPassword: z.string().min(6, {
    message: 'A confirmação de senha deve ter pelo menos 6 caracteres',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'As senhas não coincidem',
  path: ['confirmPassword'],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function Register() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  
  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function onSubmit(data: RegisterFormValues) {
    setIsLoading(true);
    try {
      // Remover confirmPassword antes de enviar
      const { confirmPassword, ...registerData } = data;
      
      // Registrar usuário usando o novo formato da API
      await apiRequest('POST', '/api/auth/register', registerData);
      
      // Tentativa de login automático após o registro
      try {
        const userData = await apiRequest('POST', '/api/auth/login', {
          username: data.username,
          password: data.password
        });
        
        toast({
          title: 'Conta criada com sucesso!',
          description: 'Redirecionando para o dashboard...',
        });
        // Redirecionar diretamente para o dashboard se o login automático funcionar
        navigate('/dashboard');
      } catch (loginError) {
        toast({
          title: 'Conta criada com sucesso!',
          description: 'Você pode fazer login agora.',
        });
        // Redirecionar para a página de login se o login automático falhar
        navigate('/login');
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Ocorreu um erro ao criar sua conta';
      
      // Verificar se é erro de usuário já existente
      if (errorMessage.includes('Nome de usuário já existe') || errorMessage.includes('já existe')) {
        toast({
          title: 'Usuário já cadastrado',
          description: `O usuário "${data.username}" já existe. Você pode fazer login diretamente.`,
          variant: 'destructive',
        });
        // Redirecionar para login após 2 segundos
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        toast({
          title: 'Erro ao registrar',
          description: errorMessage,
          variant: 'destructive',
        });
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#0b1121] to-[#162042]">
      <div className="mb-6">
        <Link to="/">
          <Logo width={220} height={80} className="cursor-pointer" />
        </Link>
      </div>
      <Card className="w-[350px] mx-4 bg-[#1e293b] border-[#334155] text-white">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-center text-white">Criar Conta</CardTitle>
          <CardDescription className="text-center text-gray-300">
            Preencha os campos abaixo para criar sua conta
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome de usuário</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Escolha um nome de usuário" 
                        disabled={isLoading} 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="Crie uma senha" 
                        disabled={isLoading} 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirmar Senha</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="Confirme sua senha" 
                        disabled={isLoading} 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Registrando...' : 'Registrar'}
              </Button>
            </form>
          </Form>
          
          {/* Seção de cadastro com Google removida */}
        </CardContent>
        <CardFooter className="flex flex-col space-y-2">
          <div className="text-center text-sm text-gray-300">
            Já tem uma conta?{' '}
            <Link to="/login" className="text-[#14b8e4] hover:underline">
              Faça login
            </Link>
          </div>
          <div className="text-center text-xs text-gray-400">
            Se você vê erro de "usuário já existe", pode fazer login diretamente
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
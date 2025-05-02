import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faFacebookF, faYoutube, faLinkedinIn, faTiktok } from "@fortawesome/free-brands-svg-icons";
import { faGoogle, faPlay } from "@fortawesome/free-solid-svg-icons";

interface ChannelStrategyProps {
  planId: number;
  onLearn: () => void;
}

export default function ChannelStrategyButtons({ planId, onLearn }: ChannelStrategyProps) {
  return (
    <div className="flex items-center gap-2">
      <Button 
        type="button" 
        variant="outline" 
        size="sm"
        className="flex items-center gap-1"
        onClick={onLearn}
      >
        <FontAwesomeIcon icon={faPlay} className="h-3 w-3" />
        Aprenda
      </Button>
      <Button 
        type="button" 
        variant="outline" 
        size="sm"
        className="flex items-center gap-1"
        onClick={() => window.open(`/channel-planner/${planId}`, '_self')}
      >
        <FontAwesomeIcon icon={faInstagram} className="h-3 w-3" />
        Planejar Canais
      </Button>
      <Button 
        type="button" 
        variant="outline" 
        size="sm"
        className="flex items-center gap-1"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        Aplique
      </Button>
    </div>
  );
}
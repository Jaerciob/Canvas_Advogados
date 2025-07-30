/td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                          </tr>
                          <tr>
                            <td>Qualidade</td>
                            <td>
                              <select className="cf24-select">
                                <option value="0">Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4" selected>4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                          </tr>
                          <tr>
                            <td>Atendimento ao Cliente</td>
                            <td>
                              <select className="cf24-select">
                                <option value="0">Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4" selected>4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                          </tr>
                          <tr>
                            <td>Reconhecimento da Marca</td>
                            <td>
                              <select className="cf24-select">
                                <option value="0">Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3" selected>3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                            <td>
                              <select className="cf24-select">
                                <option value="0" selected>Sem informação</option>
                                <option value="1">1 - Muito inferior</option>
                                <option value="2">2 - Inferior</option>
                                <option value="3">3 - Na média</option>
                                <option value="4">4 - Superior</option>
                                <option value="5">5 - Muito superior</option>
                              </select>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="cf24-form-group mt-4">
                    <label className="cf24-label" htmlFor="cf24-additional-notes">
                      Observações Adicionais (Opcional)
                    </label>
                    <textarea 
                      id="cf24-additional-notes" 
                      className="cf24-textarea" 
                      placeholder="Inclua aqui informações relevantes adicionais sobre seu negócio ou sobre os concorrentes..."
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>

            <div className="button-row">
              <button 
                className="cf24-button cf24-button-iam"
                onClick={generateIAMAnalysis}
                disabled={isIAMGenerating || !businessName || !businessIndustry}
              >
                {isIAMGenerating ? 'A IAM está analisando...' : 'Gerar Análise Competitiva com a IAM'}
                <svg className="cf24-button-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
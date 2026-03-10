// Caminho: components/ContactForm.tsx
'use client'; // Necessário para usar o useState no Next.js App Router

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nome: '',
    servico: 'Paisagismo',
    mensagem: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const phone = "5541995338665"; 
    
    const texto = `Olá! Meu nome é ${formData.nome}.%0A` +
                  `Estou interessado em: *${formData.servico}*.%0A` +
                  `Mensagem: ${formData.mensagem}`;

    const url = `https://wa.me/${phone}?text=${texto}`;
    
    window.open(url, '_blank');
  };

  return (
    <section id="contato" className="py-5 bg-white">
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-md-6 shadow-sm p-4 rounded border">
            <h2 className="text-success fw-bold text-center mb-4">Orçamento Rápido</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-bold small">Seu Nome</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required 
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold small">Serviço de Interesse</label>
                <select 
                  className="form-select"
                  onChange={(e) => setFormData({...formData, servico: e.target.value})}
                >
                  <option value="Paisagismo">Paisagismo</option>
                  <option value="Manutenção">Manutenção Geral</option>
                  <option value="Solo">Recuperação de Solo</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label fw-bold small">Sua Mensagem</label>
                <textarea 
                  className="form-control" 
                  rows={3}
                  onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-success w-100 fw-bold py-3 shadow-sm">
                <i className="bi bi-whatsapp me-2"></i>Enviar para o WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

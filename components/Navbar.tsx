// Caminho: components/Navbar.tsx
export default function Navbar() {
  const phone = "5541995338665";
  const mensagemDefault = "Olá! Gostaria de solicitar um orçamento para jardinagem.";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(mensagemDefault)}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success sticky-top shadow-sm p-3">
      <div className="container">
        <a className="navbar-brand fw-bold d-flex align-items-center" href="#">
          <i className="bi bi-tree-fill me-2 fs-3"></i>
          JARDINAGEM <span className="ms-1 text-warning">REAL</span>
        </a>
        <div className="ms-auto d-flex align-items-center">
          <a href="#servicos" className="nav-link text-white me-4 d-none d-md-block fw-bold">SERVIÇOS</a>
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-warning fw-bold shadow-sm rounded-pill px-4 text-decoration-none"
          >
            <i className="bi bi-whatsapp me-2"></i>WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}

// Caminho: components/ServiceCard.tsx
import { Service } from "@/constants/services";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 border-0 shadow-sm text-center p-4">
        <div className="mb-3 text-success">
          {/* Renderizando o ícone do Bootstrap usando a classe salva na constante */}
          <i className={`bi ${service.icon} display-4`}></i>
        </div>
        <h4 className="fw-bold text-success mb-3">{service.title}</h4>
        <p className="text-secondary small">
          {service.description}
        </p>
      </div>
    </div>
  );
}
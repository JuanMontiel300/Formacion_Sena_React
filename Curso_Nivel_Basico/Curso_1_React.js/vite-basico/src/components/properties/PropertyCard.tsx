import type { PropertyType } from '../../types/propertyType';

type PropertyCardProps = {
  property: PropertyType;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { title, location, price, image, type } = property;
  return (
    <article className="property-card">
      <img
        src={image}
        alt={title}
      />
      <div className="property-card-content">
        <h4>{title}</h4>
        <p>{location}</p>
        <p>{type || 'Tipo no especificado'}</p>
        <strong>${price} / noche</strong>
      </div>
    </article>
  );
}
import { useNavigate } from 'react-router-dom';

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/products?category=${category._id}`);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="card w-full flex flex-col items-center text-center hover:shadow-lg"
    >
      <div className="w-20 h-20 rounded-full bg-pastelPink/60 flex items-center justify-center mb-3 overflow-hidden">
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-deepPlum text-xl">🎀</span>
        )}
      </div>
      <p className="font-semibold text-deepPlum">{category.name}</p>
    </button>
  );
};

export default CategoryCard;


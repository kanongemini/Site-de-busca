export default function Filters({
  categories,
  brands,
  selectedCategory,
  selectedBrand,
  onCategoryChange,
  onBrandChange,
  onSortChange
}) {
  return (
    <div className="filters-container">
      <div className="filter-group">
        <label htmlFor="category">Categoria</label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="filter-select"
        >
          <option value="">Todas as categorias</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="brand">Marca</label>
        <select
          id="brand"
          value={selectedBrand}
          onChange={(e) => onBrandChange(e.target.value)}
          className="filter-select"
        >
          <option value="">Todas as marcas</option>
          {brands.map(brand => (
            <option key={brand} value={brand}>{brand}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort">Ordenar por</label>
        <select
          id="sort"
          onChange={(e) => onSortChange(e.target.value)}
          className="filter-select"
        >
          <option value="price-asc">Menor preço</option>
          <option value="price-desc">Maior preço</option>
          <option value="rating">Melhor avaliação</option>
          <option value="discount">Maior desconto</option>
        </select>
      </div>
    </div>
  );
}

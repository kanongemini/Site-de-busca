import { useState, useEffect } from 'react';
import { supabase } from './lib/supabase';
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [sortBy, setSortBy] = useState('price-asc');
  const [loading, setLoading] = useState(true);

  const categories = [...new Set(products.map(p => p.category))];
  const brands = [...new Set(products.map(p => p.brand))];

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFiltersAndSort();
  }, [products, searchTerm, selectedCategory, selectedBrand, sortBy]);

  async function fetchProducts() {
    setLoading(true);
    const { data, error } = await supabase
      .from('products')
      .select('*');

    if (error) {
      console.error('Error fetching products:', error);
    } else {
      setProducts(data || []);
    }
    setLoading(false);
  }

  function applyFiltersAndSort() {
    let filtered = [...products];

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (selectedBrand) {
      filtered = filtered.filter(p => p.brand === selectedBrand);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'discount': {
          const discountA = a.original_price ? ((a.original_price - a.price) / a.original_price) * 100 : 0;
          const discountB = b.original_price ? ((b.original_price - b.price) / b.original_price) * 100 : 0;
          return discountB - discountA;
        }
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="title">Busca Eletro</h1>
          <p className="subtitle">Encontre os melhores preços em eletrodomésticos</p>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

          <Filters
            categories={categories}
            brands={brands}
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            onCategoryChange={setSelectedCategory}
            onBrandChange={setSelectedBrand}
            onSortChange={setSortBy}
          />

          {loading ? (
            <div className="loading">Carregando produtos...</div>
          ) : (
            <>
              <div className="results-count">
                {filteredProducts.length} produtos encontrados
              </div>
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}

          {!loading && filteredProducts.length === 0 && (
            <div className="no-results">
              Nenhum produto encontrado. Tente ajustar os filtros.
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>Busca Eletro - Comparador de preços de eletrodomésticos</p>
      </footer>
    </div>
  );
}

export default App;

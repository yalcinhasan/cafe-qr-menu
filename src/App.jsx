import { useState } from 'react';
import menuData from './menuData.json';
import './App.css';

function App() {
  // YENİ: Sayfalar arası geçişi kontrol eden "şalter" (İlk açılışta false yani kapalı)
  const [showMenu, setShowMenu] = useState(false);
  
  const [activeCategory, setActiveCategory] = useState(menuData[0].categoryId);
  const currentCategoryData = menuData.find(
    (category) => category.categoryId === activeCategory
  );

  // EĞER ŞALTER KAPALIYSA (showMenu === false), ANA SAYFAYI GÖSTER
  if (!showMenu) {
    return (
      <div className="landing-page">
        <div className="landing-content">
          {/* 1. Logonun Kendisi */}
          <img src="/images/logo.png" alt="40+ Logo" className="cafe-logo" />
          
          <h1 className="cafe-title">MÊVAN COFFEE & LOUNGE</h1>
          <p className="welcome-text">Hoş geldiniz, keyifli anlar dileriz...</p>
          
          {/* Tıklandığında şalteri açan (true yapan) buton */}
          <button className="go-to-menu-btn" onClick={() => setShowMenu(true)}>
            Menüyü İncele
          </button>
        </div>

        {/* Alt Kısım: Lokasyon ve Sosyal Medya */}
        <footer className="landing-footer">
          <div className="location">
            📍 CAFE DİYARBAKIR, Bağcılar, 1149/1.sokak 8AA, 21090 Bağlar/DİYARBAKIR
          </div>
          <div className="social-media">
            {/* target="_blank" komutu linkin yeni sekmede/uygulamada açılmasını sağlar */}
            <a href="https://www.instagram.com/mevancoffee21_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer">
              📸 Instagram Adresimiz(mevancoffee21_)
            </a>
            
          </div>
        </footer>
      </div>
    );
  }

  // EĞER ŞALTER AÇIKSA (showMenu === true), DAHA ÖNCE YAPTIĞIMIZ MENÜYÜ GÖSTER
  return (
    <div className="menu-container">
      <header className="header">
        {/* YENİ: Ana Sayfaya Dön Butonu */}
        <button className="back-btn" onClick={() => setShowMenu(false)}>
          ← Ana Sayfa
        </button> <br /> <br />
        <h1>MÊVAN COFFE & LOUNGE</h1>
        <p>Sipariş vermek için menümüzü inceleyebilirsiniz.</p>
      </header>

      <nav className="category-nav">
        {menuData.map((category) => (
          <button
            key={category.categoryId}
            className={`category-button ${activeCategory === category.categoryId ? 'active' : ''}`}
            onClick={() => setActiveCategory(category.categoryId)}
          >
            {category.categoryName}
          </button>
        ))}
      </nav>

      <main className="product-list">
        <h2>{currentCategoryData.categoryName}</h2>
        <div className="items-grid">
          {currentCategoryData.items.map((item) => (
            <div key={item.id} className="product-card">
              <img src={item.image} alt={item.name} className="product-image" />
              <div className="product-details">
                <div className="product-header">
                  <h3 className="product-name">{item.name}</h3>
                  {/* <span className="product-price">{item.price} ₺</span> */}
                </div>
                <p className="product-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
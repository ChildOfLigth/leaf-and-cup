import { useState, useEffect, useRef } from "react";
import {
  Routes,
  BrowserRouter,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { CustomButton } from "./components/CustomButton.jsx";
import ProductList from "./components/ProductList.jsx";
import ListOfAllGoods from "./components/ListOfAllGoods.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WishList from "./components/WishList.jsx";
import MenuBurger from "./components/MenuBurger.jsx";
import ScrollToTopOnRouteChange from "./components/ScrollToTopOnRouteChange.jsx";
import { previewProducts } from "./productList.js";
import photoForPresentBlock from "./assets/imgs/photo-for-presentBlock.webp";
import photoForAboutUs from "./assets/imgs/photo-for-aboutUs-block.webp";
import photoForAboutUs_2 from "./assets/imgs/photo-for-aboutUs-block_second.webp";
import photoForAboutUs_3 from "./assets/imgs/photo-for-aboutUs-block_third.webp";
import photoForAboutUs_4 from "./assets/imgs/photo-for-aboutUs-block_fourth.webp";
import photoLocationBlock from "./assets/imgs/photoLocationBlock.webp";
import photoForPresentBlockMobileVersion from "./assets/imgs/photo-for-presentBlock_small-screen.webp";
import "./style/App.scss";
import "./style/resetDefaultStyle.css";

function AppContent(funcChengeWishList) {
  const navigate = useNavigate();
  const [activateMobileVersion, setActivateMobileVersion] = useState(false);
  const [srcForAnimatePhoto, setSrcForAnimatePhoto] = useState(photoForAboutUs);
  const location = useLocation();
  const contactBlock = useRef(null);

  useEffect(() => {
    if (location.hash) {
      if (contactBlock.current) {
        contactBlock.current.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  useEffect(() => {
    const activateMobileVersion = () => {
      setActivateMobileVersion(window.innerWidth <= 850);
    };

    activateMobileVersion();
    window.addEventListener("resize", activateMobileVersion);

    return () => window.removeEventListener("resize", activateMobileVersion);
  }, []);

  useEffect(() => {
    const allPhoto = [
      photoForAboutUs,
      photoForAboutUs_2,
      photoForAboutUs_3,
      photoForAboutUs_4,
    ];

    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % allPhoto.length;
      setSrcForAnimatePhoto(allPhoto[index]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="App">
      <div
        className={
          activateMobileVersion
            ? "present-block mobile-version"
            : "present-block"
        }
      >
        <div className="present-block_information-block">
          <h1 className="information-block_title">Leaf & Cup</h1>
          <p className="information-block_description">
            В Leaf & Cup мы верим, что чай — это больше, чем просто напиток —
            это момент спокойствия, ритуал связи и источник вдохновения. Наше
            кафе было создано как уютное пространство, где вы можете отдохнуть
            от городской суеты, насладиться ароматом тщательно отобранных чаев и
            поделиться разговорами за чашкой дымящегося чая.
          </p>
          <CustomButton
            onClick={() => navigate("/leaf-and-cup/list-of-allGoods")}
          >
            Каталог
          </CustomButton>
        </div>
        <img
          src={
            activateMobileVersion
              ? photoForPresentBlockMobileVersion
              : photoForPresentBlock
          }
          alt="cap-of-tea"
          className="photo-for-presentBlock"
        />
      </div>

      <ProductList
        arrayWithProducts={previewProducts}
        functToChangeList={funcChengeWishList}
        classNameForCard="productList-card_product-map"
      />

      <div className="aboutUs">
        <ul className="aboutUs_column">
          <li>
            <div className="column_text-content">
              <div className="text-content_title">
                <p className="title_column-index">1</p>
                <h3>Редкие сорта чая</h3>
              </div>
              <p>
                Не только классика, но и эксклюзивные коллекции со всего мира
              </p>
            </div>
          </li>

          <li>
            <div className="column_text-content">
              <div className="text-content_title">
                <p className="title_column-index">2</p>
                <h3>Высокое качество каждого заваривания</h3>
              </div>

              <p>
                Мы заботимся о том, чтобы каждый чай был свежим, насыщенным и
                идеально раскрывал свой вкус.
              </p>
            </div>
          </li>
        </ul>

        <img
          src={srcForAnimatePhoto}
          alt="aboutUs_decoratePhoto"
          className="aboutUs_decoratePhoto"
        />

        <ul className="aboutUs_column">
          <li>
            <div className="column_text-content">
              <div className="text-content_title">
                <p className="title_column-index">3</p>
                <h3>Уютная атмосфера</h3>
              </div>

              <p>
                Интерьер и музыка создают пространство, где хочется остаться
                подольше
              </p>
            </div>
          </li>

          <li>
            <div className="column_text-content">
              <div className="text-content_title">
                <p className="title_column-index">4</p>
                <h3>Дружелюбный сервис</h3>
              </div>

              <p>Бариста и сотрудники помогают выбрать чай под настроение.</p>
            </div>
          </li>
        </ul>
      </div>

      <div className="cafe-location" id="cafe-location" ref={contactBlock}>
        <div className="cafe-location_text-content">
          <h3>Найди свой любимый вкус чая в Leaf & Cup!</h3>
          <p>Киев ул. Броварская 33</p>
          <p>+(380)-98-230-78-98</p>
        </div>

        <div className="cafe-location_img">
          <img src={photoLocationBlock} alt="Photo for location block" />
        </div>
      </div>
    </main>
  );
}

export default function App() {
  const [wishList, setWishList] = useState(() => {
    const saved = localStorage.getItem("storage-with-wish-list");
    return saved ? JSON.parse(saved) : [];
  });

  const [activeMenuBurger, setActiveMenuBurger] = useState(false);

  useEffect(() => {
    localStorage.setItem("storage-with-wish-list", JSON.stringify(wishList));
  }, [wishList]);

  return (
    <BrowserRouter>
      <ScrollToTopOnRouteChange />
      <Header
        activeMenuBurger={activeMenuBurger}
        toggleModal={setActiveMenuBurger}
      />
      <Routes>
        <Route
          path="/leaf-and-cup"
          element={<AppContent funcChengeWishList={setWishList} />}
        />

        <Route
          path="/leaf-and-cup/list-of-allGoods"
          element={<ListOfAllGoods functToChangeList={setWishList} />}
        />

        <Route
          path="/leaf-and-cup/wish-list"
          element={
            <WishList wishList={wishList} functToChangeList={setWishList} />
          }
        />
      </Routes>

      <MenuBurger
        activeMenuBurger={activeMenuBurger}
        toggleMenuBurger={setActiveMenuBurger}
      />
      <Footer />
    </BrowserRouter>
  );
}

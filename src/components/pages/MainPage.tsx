import Header from '../layout/Header';
import Products from './Products';
import Contact from './Contact';
import Home from './Home';
import Footer from '../layout/Footer';

export default function MainPage() {
    return (
        <div>
            <div className="sticky top-0 z-50">
                <Header />
            </div>
            <section id="header">
                <Home />
            </section>
            <section id="products">
                <Products />
            </section>
            <section id="contact">
                <Contact />
            </section>
            <Footer />
        </div>
    );
}

import { Switch, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import ShopPage from "../pages/ShopPage";
import ProductDetailPage from "../pages/ProductDetailPage";



export default function PageContent() {
    return (
        <main>
            <Switch>
                <Route exact path="/">
                    <HomePage />
                </Route>
                <Route exact path="/shop">
                    <ShopPage />
                </Route>
                <Route exact path="/product/:id">
                    <ProductDetailPage />
                </Route>
            </Switch>
        </main>
    )
}
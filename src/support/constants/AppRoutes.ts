// Every page url or path will be here

export class AppRoutes {

    //This is best option for scaling
    private static route(path: string): string {
        return `index.php?route=${path}`;
    }

    // Application base route
    public static readonly HOME = './';

    // Customer authentication routes
    public static readonly LOGIN = this.route('account/login');
    public static readonly REGISTER = this.route('account/register');
    public static readonly FORGOTTEN_PASSWORD = this.route('account/forgotten');
    public static readonly LOGOUT = this.route('account/logout');

    // Customer account routes
    public static readonly ACCOUNT = this.route('account/account');
    public static readonly EDIT_ACCOUNT = this.route('account/edit');
    public static readonly CHANGE_PASSWORD = this.route('account/password');
    public static readonly ADDRESS_BOOK = this.route('account/address');
    public static readonly WISH_LIST = this.route('account/wishlist');
    public static readonly ORDER_HISTORY = this.route('account/order');
    public static readonly DOWNLOADS = this.route('account/download');
    public static readonly RETURNS = this.route('account/return');
    public static readonly TRANSACTIONS = this.route('account/transaction');
    public static readonly NEWSLETTER = this.route('account/newsletter');

    // Product routes
    public static readonly SEARCH = this.route('product/search');
    public static readonly COMPARE = this.route('product/compare');

    // Shopping routes
    public static readonly CART = this.route('checkout/cart');
    public static readonly CHECKOUT = this.route('checkout/checkout');
    public static readonly ORDER_SUCCESS = this.route('checkout/success');

    // Customer service routes
    public static readonly CONTACT_US = this.route('information/contact');
    public static readonly SITEMAP = this.route('information/sitemap');
    public static readonly SPECIAL_OFFERS = this.route('product/special');

    // Address Management Routes
    public static readonly ADD_ADDRESS = this.route('account/address/add');

    public static readonly LOGIN_URL_PATTERN = /route=account\/login/;
    public static readonly ACCOUNT_URL_PATTERN = /route=account\/account/;
    public static readonly LOGOUT_URL_PATTERN = /route=account\/logout/;
    public static readonly SEARCH_URL_PATTERN = /route=product\/search/;

    public static readonly ACCOUNT_SUCCESS = this.route('account/success');

    // URL validation patterns
    public static readonly REGISTER_URL_PATTERN = /route=account\/register/;
    public static readonly ACCOUNT_SUCCESS_URL_PATTERN = /route=account\/success/;

    // Dynamic product route or product details route
    public static productDetails(productId: string): string {
        return `index.php?route=product/product&product_id=${encodeURIComponent(productId)}`;
    }

    // Category route
    public static categoryProducts(categoryPath: string): string {
        return `index.php?route=product/category&path=${encodeURIComponent(categoryPath)}`;
    }

    // Customer account routes  
    public static editAddress(addressId: string): string {
        return `index.php?route=account/address/edit&address_id=${encodeURIComponent(addressId)}`;
    }
}













/*export class AppRoutes {

    //Home Page
    public static readonly HOME = './';

    //Login Page
    public static readonly LOGIN = 'index.php?route=account/login';
    public static readonly REGISTER = 'index.php?route=account/register';
    public static readonly FORGETTEN_PASSWORD = 'index.php?route=account/forgotten';
    public static readonly LOGOUT = 'index.php?route=account/logout';

}*/
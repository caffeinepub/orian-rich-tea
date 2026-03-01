import MixinStorage "blob-storage/Mixin";
import Migration "migration";
import Storage "blob-storage/Storage";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import List "mo:core/List";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat32 "mo:core/Nat32";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

// Running migration via with clause
(with migration = Migration.run)
actor {
  include MixinStorage();

  type ProductId = Nat32;
  type Product = {
    id : ProductId;
    name : Text;
    price : Nat;
    category : Text;
    description : Text;
    featuredSection : ?Text;
    images : [Storage.ExternalBlob];
  };

  type CartItem = {
    productId : ProductId;
    quantity : Nat;
  };

  type BlogPost = {
    id : Nat;
    title : Text;
    content : Text;
    coverImage : ?Storage.ExternalBlob;
  };

  type CheckoutInfo = {
    hints : Text;
  };

  module Product {
    public func compareByName(product1 : Product, product2 : Product) : Order.Order {
      Text.compare(product1.name, product2.name);
    };
  };

  // Products
  let products = Map.empty<ProductId, Product>();

  func initializeProducts() {
    products.add(
      Nat32.fromNat(1),
      {
        id = Nat32.fromNat(1);
        name = "Orian Rich Tea – Classic Blend 250g";
        // All 250g teas set to ₹139 (proper value, not hardcoding for migration safety)
        price = 139;
        category = "Classic Teas";
        description = "Classic blend with rich aroma and flavor. ";
        featuredSection = ?"Best Sellers";
        images = [];
      },
    );

    products.add(
      Nat32.fromNat(2),
      {
        id = Nat32.fromNat(2);
        name = "Tea Tasting Gift Pack";
        price = 3499;
        category = "Gift Packs";
        description = "12 flavors, perfect for gifting.";
        featuredSection = ?"Tea Gift Packs";
        images = [];
      },
    );

    products.add(
      Nat32.fromNat(3),
      {
        id = Nat32.fromNat(3);
        name = "Premium Assam Estate";
        price = 4999;
        category = "Premium Blends";
        description = "Single estate tea with the highest aroma. ";
        featuredSection = ?"Customer Favorites";
        images = [];
      },
    );

    products.add(
      Nat32.fromNat(4),
      {
        id = Nat32.fromNat(4);
        name = "Orian Green Wellness Tea";
        price = 1199;
        category = "Classic Teas";
        description = "Refreshing green tea with antioxidants.";
        featuredSection = ?"Best Sellers";
        images = [];
      },
    );

    products.add(
      Nat32.fromNat(5),
      {
        id = Nat32.fromNat(5);
        name = "Monsoon Chai Tea";
        price = 2499;
        category = "Premium Blends";
        description = "Classic spiced chai. ";
        featuredSection = ?"Special Offers";
        images = [];
      },
    );

    products.add(
      Nat32.fromNat(6),
      {
        id = Nat32.fromNat(6);
        name = "Deluxe Tea Sampler Pack";
        price = 2299;
        category = "Gift Packs";
        description = "Selection of top teas. ";
        featuredSection = ?"Tea Gift Packs";
        images = [];
      },
    );

    products.add(
      Nat32.fromNat(7),
      {
        id = Nat32.fromNat(7);
        name = "Tea Mug & Premium Tea Set";
        price = 1899;
        category = "Tea Accessories";
        description = "Crafted ceramic mug with tea samples.";
        featuredSection = ?"Special Offers";
        images = [];
      },
    );

    products.add(
      Nat32.fromNat(8),
      {
        id = Nat32.fromNat(8);
        name = "Classic Darjeeling Tea";
        price = 2799;
        category = "Classic Teas";
        description = "Light and floral flavor.";
        featuredSection = ?"Customer Favorites";
        images = [];
      },
    );
  };

  // Cart
  let userCarts = Map.empty<Principal, List.List<CartItem>>();

  // Blog Posts
  let blogPosts = Map.empty<Nat, BlogPost>();

  // Initialize products and blogs once
  var initialized = false;

  public shared ({ caller }) func initializeStableProductData() : async () {
    if (initialized) {
      Runtime.trap("Products and blog posts already initialized");
    };
    initializeProducts();
    initializeBlogPosts();
    initialized := true;
  };

  // Product Queries
  public query ({ caller }) func getProduct(productId : ProductId) : async Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        product.category == category;
      }
    );
  };

  public query ({ caller }) func getFeaturedProducts(section : Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        switch (product.featuredSection) {
          case (null) { false };
          case (?featuredSection) { featuredSection == section };
        };
      }
    );
  };

  // Shopping Cart
  public shared ({ caller }) func addToCart(productId : ProductId, quantity : Nat) : async () {
    if (quantity <= 0) {
      Runtime.trap("Quantity must be greater than 0");
    };

    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?_) {};
    };

    switch (userCarts.get(caller)) {
      case (null) {
        let newCart = List.empty<CartItem>();
        newCart.add({ productId; quantity });
        userCarts.add(caller, newCart);
      };
      case (?cart) {
        let itemIndex = cart.values().toArray().findIndex(
          func(item) {
            item.productId == productId;
          }
        );

        let finalCart = cart.toArray();
        switch (itemIndex) {
          case (null) {
            // Add new item
            let updatedCart = cart.toArray().concat([{ productId; quantity }]);
            userCarts.add(caller, List.fromArray<CartItem>(updatedCart));
          };
          case (?index) {
            let existingQuantity = finalCart[index].quantity;
            // Convert immutable array to mutable for assignment
            let mutableCart = finalCart.toVarArray<CartItem>();
            mutableCart[index] := { productId; quantity = existingQuantity + quantity };
            userCarts.add(caller, List.fromArray<CartItem>(mutableCart.toArray()));
          };
        };
      };
    };
  };

  public query ({ caller }) func getCart() : async [CartItem] {
    switch (userCarts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart.toArray() };
    };
  };

  // Checkout
  let checkoutInfo : CheckoutInfo = {
    hints = "Hints for secure payment processing.";
  };

  public query ({ caller }) func getCheckoutInfo() : async CheckoutInfo {
    checkoutInfo;
  };

  // Blog Posts & Recommendations
  func initializeBlogPosts() {
    blogPosts.add(
      1,
      {
        id = 1;
        title = "Benefits of Rich Tea";
        content = "Rich tea offers numerous benefits...";
        coverImage = null;
      },
    );

    blogPosts.add(
      2,
      {
        id = 2;
        title = "How to Brew the Perfect Cup";
        content = "Brewing the perfect cup requires...";
        coverImage = null;
      },
    );

    blogPosts.add(
      3,
      {
        id = 3;
        title = "Tea Pairing Tips";
        content = "Pairing tea with different foods...";
        coverImage = null;
      },
    );
  };

  public query ({ caller }) func getBlogPosts() : async [BlogPost] {
    blogPosts.values().toArray();
  };

  public query ({ caller }) func getBlogPost(postId : Nat) : async BlogPost {
    switch (blogPosts.get(postId)) {
      case (null) { Runtime.trap("Blog post does not exist") };
      case (?post) { post };
    };
  };

  // Recommendations
  public query ({ caller }) func getPersonalizedRecommendations(_userId : Nat) : async [Product] {
    products.values().toArray().sliceToArray(0, 4);
  };

  public query ({ caller }) func getBrowsingRecommendations(_productId : ProductId) : async [Product] {
    products.values().toArray().sliceToArray(4, 4);
  };
};

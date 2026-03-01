import Map "mo:core/Map";
import Nat32 "mo:core/Nat32";
import Storage "blob-storage/Storage";

module {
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

  type OldActor = {
    products : Map.Map<ProductId, Product>;
  };

  type NewActor = {
    products : Map.Map<ProductId, Product>;
  };

  public func run(old : OldActor) : NewActor {
    let newProducts = old.products.map<ProductId, Product, Product>(
      func(_id, product) {
        if (product.name.contains(#text "250g")) {
          { product with price = 139 };
        } else {
          product;
        };
      }
    );
    { old with products = newProducts };
  };
};

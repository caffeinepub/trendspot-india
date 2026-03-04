import Nat "mo:core/Nat";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";

actor {
  type Category = {
    #Tops;
    #Bottoms;
    #Outerwear;
    #Dresses;
  };

  type Product = {
    id : Nat;
    name : Text;
    category : Category;
    price : Nat;
    description : Text;
    sizes : [Text];
  };

  module Product {
    public func fromText(text : Text) : Category {
      switch (text) {
        case ("Tops") { #Tops };
        case ("Bottoms") { #Bottoms };
        case ("Outerwear") { #Outerwear };
        case ("Dresses") { #Dresses };
        case (_) { Runtime.trap("Invalid category text: " # text) };
      };
    };
  };

  let products = Map.fromIter<Nat, Product>(
    [
      (
        1,
        {
          id = 1;
          name = "Slim-Fit Indigo Denim Jeans";
          category = #Bottoms;
          price = 18900;
          description = "Premium selvedge denim, tailored for a modern slim fit. Durable and stylish for all occasions.";
          sizes = ["28", "30", "32", "34", "36"];
        },
      ),
      (
        2,
        {
          id = 2;
          name = "Classic Linen Button-Down Shirt";
          category = #Tops;
          price = 14500;
          description = "Breathable and lightweight linen, perfectly tailored for comfort and style. Ideal for warm weather.";
          sizes = ["XS", "S", "M", "L", "XL"];
        },
      ),
      (
        3,
        {
          id = 3;
          name = "Tailored Camel Wool Blazer";
          category = #Outerwear;
          price = 39500;
          description = "Exquisite tailoring in fine wool fabric, providing a sophisticated silhouette.";
          sizes = ["XS", "S", "M", "L", "XL"];
        },
      ),
      (
        4,
        {
          id = 4;
          name = "Sage Satin Midi Slip Dress";
          category = #Dresses;
          price = 26500;
          description = "Silky satin material with a flattering midi length design. Elegant and versatile.";
          sizes = ["XS", "S", "M", "L", "XL"];
        },
      ),
    ].values(),
  );

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    products.values().filter(
      func(product) {
        product.category == category;
      }
    ).toArray();
  };

  public query ({ caller }) func getProductById(id : Nat) : async Product {
    switch (products.get(id)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?product) { product };
    };
  };
};

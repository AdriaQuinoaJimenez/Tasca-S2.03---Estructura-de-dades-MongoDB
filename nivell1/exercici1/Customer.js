db.createCollection("Customer", {
  validator: {
    $jsonSchema: {
      "bsonType": "object",
      "title": "Customer",
      "required": ["name", "address", "phone", "email", "register_date", "last_shoppings"],
      "properties": {
        "name": {
          "bsonType": "string"
        },
        "address": {
          "bsonType": "object",
          "title": "object",
          "required": ["street", "number", "floor", "door", "city", "postal_code", "country"],
          "properties": {
            "street": {
              "bsonType": "string"
            },
            "number": {
              "bsonType": "int"
            },
            "floor": {
              "bsonType": "int"
            },
            "door": {
              "bsonType": "int"
            },
            "city": {
              "bsonType": "string"
            },
            "postal_code": {
              "bsonType": "string"
            },
            "country": {
              "bsonType": "string"
            }
          }
        },
        "phone": {
          "bsonType": "string"
        },
        "email": {
          "bsonType": "string"
        },
        "register_date": {
          "bsonType": "date"
        },
        "last_shoppings": {
          "bsonType": "array",
          "items": {
            "title": "object",
            "required": ["brand", "graduation", "glass_color", "frame_type", "frame_color", "price", "employee_name", "sale_date"],
            "properties": {
              "brand": {
                "bsonType": "string"
              },
              "graduation": {
                "bsonType": "object",
                "title": "object",
                "required": ["right_eye", "left_eye"],
                "properties": {
                  "right_eye": {
                    "bsonType": "decimal"
                  },
                  "left_eye": {
                    "bsonType": "decimal"
                  }
                }
              },
              "glass_color": {
                "bsonType": "object",
                "title": "object",
                "required": ["right_color", "left_color"],
                "properties": {
                  "right_color": {
                    "bsonType": "string"
                  },
                  "left_color": {
                    "bsonType": "string"
                  }
                }
              },
              "frame_type": {
                "enum": ["rimless", "plastic", "metallic"]
              },
              "frame_color": {
                "bsonType": "string"
              },
              "price": {
                "bsonType": "decimal"
              },
              "employee_name": {
                "bsonType": "string"
              },
              "sale_date": {
                "bsonType": "date"
              }
            }
          }
        },
        "recommended_by": {
          "bsonType": "objectId"
        }
      }
    }
  }
});
db.createCollection("glasses", {
  validator: {
    $jsonSchema: {
      "bsonType": "object",
      "title": "glasses",
      "required": ["brand", "frame_type", "graduation", "frame_color", "glass_color", "provider", "price", "bought_by"],
      "properties": {
        "brand": {
          "bsonType": "string"
        },
        "frame_type": {
          "enum": ["rimless", "plastic", "metallic"]
        },
        "graduation": {
          "bsonType": "object",
          "title": "object",
          "required": ["left_eye", "right_eye"],
          "properties": {
            "left_eye": {
              "bsonType": "decimal"
            },
            "right_eye": {
              "bsonType": "decimal"
            }
          }
        },
        "frame_color": {
          "bsonType": "string"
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
        "provider": {
          "bsonType": "object",
          "title": "object",
          "required": ["name", "address", "phone", "fax", "nif"],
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
            "fax": {
              "bsonType": "string"
            },
            "nif": {
              "bsonType": "string"
            }
          }
        },
        "price": {
          "bsonType": "decimal"
        },
        "bought_by": {
          "bsonType": "array",
          "items": {
            "title": "object",
            "required": ["name", "postal_address", "phone", "email", "register_date", "sold_by", "sale_date"],
            "properties": {
              "name": {
                "bsonType": "string"
              },
              "postal_address": {
                "bsonType": "string"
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
              "recommended_by": {
                "bsonType": "string"
              },
              "sold_by": {
                "bsonType": "string"
              },
              "sale_date": {
                "bsonType": "date"
              }
            }
          }
        }
      }
    }
  }
});
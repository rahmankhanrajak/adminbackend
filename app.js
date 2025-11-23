import express from "express";
import cors from "cors";
import {
  getVendors,
  getVendor,
  createVendor,
  updateVendor,
  deleteVendor,
  getBrands,
  getBrandsByVendor,
  getBrand,
  createBrand,
  updateBrand,
  deleteBrand,
  getProducts,
  getProductsByVendor,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./database.js";

const app = express();

//
app.use(cors());
app.use(express.json());

app.get("/api/vendors", async (req, res) => {
  try {
    const vendors = await getVendors();
    res.json(vendors);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vendors" });
  }
});

// Get single vendor
app.get("/api/vendors/:id", async (req, res) => {
  try {
    const vendor = await getVendor(req.params.id);
    if (!vendor) {
      return res.status(404).json({ error: "Vendor not found" });
    }
    res.json(vendor);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vendor" });
  }
});

app.post("/api/vendors", async (req, res) => {
  try {
    const { vendor_name, area, address } = req.body;

    if (!vendor_name || !area || !address) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const vendor = await createVendor(vendor_name, area, address);
    res.status(201).json(vendor);
  } catch (error) {
    res.status(500).json({ error: "Failed to create vendor" });
  }
});

app.put("/api/vendors/:id", async (req, res) => {
  try {
    const { vendor_name, area, address } = req.body;

    if (!vendor_name || !area || !address) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const vendor = await updateVendor(
      req.params.id,
      vendor_name,
      area,
      address
    );
    if (!vendor) {
      return res.status(404).json({ error: "Vendor not found" });
    }
    res.json(vendor);
  } catch (error) {
    res.status(500).json({ error: "Failed to update vendor" });
  }
});

app.delete("/api/vendors/:id", async (req, res) => {
  try {
    const deleted = await deleteVendor(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Vendor not found" });
    }
    res.json({ message: "Vendor deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete vendor" });
  }
});

app.get("/api/brands", async (req, res) => {
  try {
    const brands = await getBrands();
    res.json(brands);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch brands" });
  }
});

app.get("/api/vendors/:vendorId/brands", async (req, res) => {
  try {
    const brands = await getBrandsByVendor(req.params.vendorId);
    res.json(brands);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch brands" });
  }
});

app.get("/api/brands/:id", async (req, res) => {
  try {
    const brand = await getBrand(req.params.id);
    if (!brand) {
      return res.status(404).json({ error: "Brand not found" });
    }
    res.json(brand);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch brand" });
  }
});

app.post("/api/brands", async (req, res) => {
  try {
    const { vendor_id, brand_name } = req.body;

    if (!vendor_id || !brand_name) {
      return res
        .status(400)
        .json({ error: "Vendor ID and brand name are required" });
    }

    const brand = await createBrand(vendor_id, brand_name);
    res.status(201).json(brand);
  } catch (error) {
    res.status(500).json({ error: "Failed to create brand" });
  }
});

app.put("/api/brands/:id", async (req, res) => {
  try {
    const { vendor_id, brand_name } = req.body;

    if (!vendor_id || !brand_name) {
      return res
        .status(400)
        .json({ error: "Vendor ID and brand name are required" });
    }

    const brand = await updateBrand(req.params.id, vendor_id, brand_name);
    if (!brand) {
      return res.status(404).json({ error: "Brand not found" });
    }
    res.json(brand);
  } catch (error) {
    res.status(500).json({ error: "Failed to update brand" });
  }
});

app.delete("/api/brands/:id", async (req, res) => {
  try {
    const deleted = await deleteBrand(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Brand not found" });
    }
    res.json({ message: "Brand deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete brand" });
  }
});

app.get("/api/products", async (req, res) => {
  try {
    const products = await getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.get("/api/vendors/:vendorId/products", async (req, res) => {
  try {
    const products = await getProductsByVendor(req.params.vendorId);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await getProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

app.post("/api/products", async (req, res) => {
  try {
    const { vendor_id, brand_id, quantity } = req.body;

    if (!vendor_id || !brand_id || !quantity) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const product = await createProduct(vendor_id, brand_id, quantity);
    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to create product" });
  }
});

app.put("/api/products/:id", async (req, res) => {
  try {
    const { vendor_id, brand_id, quantity } = req.body;

    if (!vendor_id || !brand_id || !quantity) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const product = await updateProduct(
      req.params.id,
      vendor_id,
      brand_id,
      quantity
    );
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to update product" });
  }
});

app.delete("/api/products/:id", async (req, res) => {
  try {
    const deleted = await deleteProduct(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete product" });
  }
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

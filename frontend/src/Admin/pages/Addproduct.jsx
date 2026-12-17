import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaBoxOpen, FaTag, FaRupeeSign, FaWarehouse, FaImage, FaListUl, FaPlus, FaChevronDown,} from "react-icons/fa";

const BLUE = "#0d6efd";
const BLUE_DARK = "#0b5ed7";

const EMPTY_FORM = {
  productname: "",
  price: "",
  stock: "",
  img: "",
  category: "", 
};

function Addproduct() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");
  const [focused, setFocused] = useState(null);
  const [btnHover, setBtnHover] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [categories, setCategories] = useState([]);
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  const API = "http://localhost:3000/all-cat";
  const API2 = "http://localhost:3000/add-product";

  useEffect(() => {
    async function getData() {
      try {
        const response = await axios.get(API);
        if (response.status === 200) {
          setCategories(response.data.categories || []);
        }
      } catch (error) {
        setErrors((prev) => ({ ...prev, submit: "Could not load categories." }));
      }
    }
    getData();
  }, []);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = width <= 576;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "", submit: "" }));
    setSuccess("");
  };

  const validate = () => {
    const err = {};

    if (!form.productname.trim()) err.productname = "Product name is required.";

    if (form.price === "" || Number(form.price) <= 0) {
      err.price = "Enter a price greater than 0.";
    }

    if (
      form.stock === "" ||
      Number(form.stock) < 0 ||
      !Number.isInteger(Number(form.stock))
    ) {
      err.stock = "Enter a whole number (0 or more).";
    }

    const img = form.img.trim();
    if (!img) {
      err.img = "Image URL is required.";
    } else if (!/^(https?:\/\/|\/)/i.test(img)) {
      err.img = "Use a full URL (https://...) or a path like /images/x.jpg.";
    }

    if (!form.category) err.category = "Please select a category.";

    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) {
      setSuccess("");
      return;
    }

    const newProduct = {
      productname: form.productname.trim(),
      price: Number(form.price),
      stock: Number(form.stock),
      img: form.img.trim(),
      category: form.category,
    };

    try {
    setSubmitting(true);

    console.log("Product Data:", newProduct);

    const response = await axios.post(API2, newProduct);

    console.log("Backend Response:", response.data);

    if (response.status === 200 || response.status === 201) {
        setSuccess(`"${newProduct.productname}" was added successfully.`);
        setErrors({});
        setForm(EMPTY_FORM);
    }

} catch (error) {
    console.log("FULL ERROR:", error.response?.data || error);

    setSuccess("");

    setErrors({
        submit:
            error.response?.data?.message ||
            "Could not add the product. Please try again."
    });

} finally {
    setSubmitting(false);
}
  };

  const s = {
    page: {
      minHeight: "100vh",
      width: "100%",
      background: "#f3f6fb",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      padding: isMobile ? "16px 12px 40px" : "40px 16px 60px",
      boxSizing: "border-box",
      fontFamily: "'Montserrat', 'Segoe UI', sans-serif",
    },
    card: {
      width: "100%",
      maxWidth: "770px",
      background: "#fff",
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow: "0 10px 40px rgba(20, 40, 90, 0.15)",
    },
    header: {
      background: BLUE,
      color: "#fff",
      textAlign: "center",
      padding: isMobile ? "26px 16px 28px" : "34px 20px 40px",
    },
    headerIcon: {
      fontSize: isMobile ? "30px" : "38px",
      marginBottom: "10px",
      display: "block",
      marginLeft: "auto",
      marginRight: "auto",
    },
    headerTitle: {
      margin: "0 0 6px",
      fontSize: isMobile ? "26px" : "34px",
      fontWeight: 600,
    },
    headerSub: {
      margin: 0,
      fontSize: isMobile ? "14px" : "16px",
      color: "rgba(255, 255, 255, 0.78)",
    },
    body: {
      padding: isMobile ? "22px 18px 28px" : "30px 34px 36px",
    },
    group: { marginBottom: "22px" },
    label: {
      display: "block",
      marginBottom: "10px",
      fontSize: "16px",
      fontWeight: 600,
      color: "#222",
    },
    row: {
      display: "grid",
      gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
      columnGap: "34px",
    },
    error: {
      margin: "6px 0 0",
      fontSize: "12.5px",
      color: "#dc3545",
    },
  };

  const inputWrap = (name) => ({
    display: "flex",
    alignItems: "stretch",
    height: "50px",
    border: `1px solid ${errors[name] ? "#dc3545" : focused === name ? "#86b7fe" : "#dee2e6"
      }`,
    borderRadius: "8px",
    overflow: "hidden",
    background: "#fff",
    boxShadow: focused === name ? "0 0 0 3px rgba(13, 110, 253, 0.15)" : "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  });

  const iconBox = {
    width: "58px",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8f9fa",
    borderRight: "1px solid #dee2e6",
    color: "#222",
    fontSize: "17px",
  };

  const fieldStyle = {
    flex: 1,
    minWidth: 0,
    border: "none",
    outline: "none",
    background: "transparent",
    padding: "0 16px",
    fontFamily: "inherit",
    fontSize: "16px",
    color: "#212529",
  };

  return (
    <div style={s.page}>
      <div style={s.card}>
        {/* HEADER */}
        <div style={s.header}>
          <FaBoxOpen style={s.headerIcon} />
          <h1 style={s.headerTitle}>Add Product</h1>
          <p style={s.headerSub}>Enter the product details below</p>
        </div>

        {/* FORM */}
        <form style={s.body} onSubmit={handleSubmit} noValidate>
          {success && (
            <div
              role="status"
              style={{
                marginBottom: "22px",
                padding: "11px 14px",
                borderRadius: "8px",
                background: "#d1e7dd",
                color: "#0f5132",
                fontSize: "14px",
              }}
            >
              {success}
            </div>
          )}

          {/* Product Name */}
          <div style={s.group}>
            <label htmlFor="productname" style={s.label}>
              Product Name
            </label>
            <div style={inputWrap("productname")}>
              <span style={iconBox}>
                <FaTag />
              </span>
              <input
                id="productname"
                type="text"
                name="productname"
                value={form.productname}
                placeholder="e.g. Galaxy S24"
                onChange={handleChange}
                onFocus={() => setFocused("productname")}
                onBlur={() => setFocused(null)}
                style={fieldStyle}
              />
            </div>
            {errors.productname && <p style={s.error}>{errors.productname}</p>}
          </div>

          {/* Price + Stock */}
          <div style={{ ...s.row, ...s.group }}>
            <div style={{ marginBottom: isMobile ? "22px" : 0 }}>
              <label htmlFor="price" style={s.label}>
                Price
              </label>
              <div style={inputWrap("price")}>
                <span style={iconBox}>
                  <FaRupeeSign />
                </span>
                <input
                  id="price"
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  value={form.price}
                  placeholder="0.00"
                  onChange={handleChange}
                  onFocus={() => setFocused("price")}
                  onBlur={() => setFocused(null)}
                  style={fieldStyle}
                />
              </div>
              {errors.price && <p style={s.error}>{errors.price}</p>}
            </div>

            <div>
              <label htmlFor="stock" style={s.label}>
                Stock
              </label>
              <div style={inputWrap("stock")}>
                <span style={iconBox}>
                  <FaWarehouse />
                </span>
                <input
                  id="stock"
                  type="number"
                  name="stock"
                  min="0"
                  step="1"
                  value={form.stock}
                  placeholder="0"
                  onChange={handleChange}
                  onFocus={() => setFocused("stock")}
                  onBlur={() => setFocused(null)}
                  style={fieldStyle}
                />
              </div>
              {errors.stock && <p style={s.error}>{errors.stock}</p>}
            </div>
          </div>

          {/* Image URL */}
          <div style={s.group}>
            <label htmlFor="img" style={s.label}>
              Image URL
            </label>
            <div style={inputWrap("img")}>
              <span style={iconBox}>
                <FaImage />
              </span>
              <input
                id="img"
                type="text"
                name="img"
                value={form.img}
                placeholder="https://example.com/image.jpg"
                onChange={handleChange}
                onFocus={() => setFocused("img")}
                onBlur={() => setFocused(null)}
                style={fieldStyle}
              />
            </div>
            {errors.img && <p style={s.error}>{errors.img}</p>}
          </div>

          {/* Category */}
          <div style={s.group}>
            <label htmlFor="category" style={s.label}>
              Category
            </label>
            <div style={{ ...inputWrap("category"), position: "relative" }}>
              <span style={iconBox}>
                <FaListUl />
              </span>
              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                onFocus={() => setFocused("category")}
                onBlur={() => setFocused(null)}
                style={{
                  ...fieldStyle,
                  appearance: "none",
                  WebkitAppearance: "none",
                  paddingRight: "44px",
                  cursor: "pointer",
                  color: form.category ? "#212529" : "#555",
                }}
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option value={category._id} key={category._id}>
                    {category.categoryname}
                  </option>
                ))}
              </select>
              <FaChevronDown
                style={{
                  position: "absolute",
                  right: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  fontSize: "13px",
                  color: "#444",
                  pointerEvents: "none",
                }}
              />
            </div>
            {errors.category && <p style={s.error}>{errors.category}</p>}
          </div>

          {errors.submit && (
            <p style={{ ...s.error, marginBottom: "14px", fontSize: "13.5px" }}>
              {errors.submit}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            style={{
              width: "100%",
              height: "54px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              border: "none",
              borderRadius: "8px",
              background: btnHover && !submitting ? BLUE_DARK : BLUE,
              opacity: submitting ? 0.7 : 1,
              color: "#fff",
              fontFamily: "inherit",
              fontSize: "18px",
              fontWeight: 500,
              cursor: submitting ? "not-allowed" : "pointer",
              transition: "background 0.2s ease",
            }}
          >
            <FaPlus style={{ fontSize: "15px" }} />
            {submitting ? "Adding..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Addproduct;
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Button from "../components/ui/Button.jsx";
import Notice from "../components/ui/Notice.jsx";
import Panel from "../components/ui/Panel.jsx";
import PillGroup from "../components/ui/PillGroup.jsx";
import StatCard from "../components/ui/StatCard.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { Alert, Input, Select, Textarea, checkClass } from "../components/ui/Field.jsx";
import { categories } from "../data/catalog.js";
import { productImageOptions } from "../data/operations.js";
import { formatCurrency, slugify } from "../lib/format.js";
import { useDemoStore } from "../state/DemoStore.jsx";

const categoryOptions = categories.filter((category) => category !== "All");
const statusFilters = ["All", "Active", "Draft"];

const emptyForm = {
  name: "",
  category: categoryOptions[0],
  price: "",
  pv: "",
  size: "",
  description: "",
  highlights: "",
  ingredients: "",
  howToUse: "",
  image: productImageOptions[0].value,
  active: true
};

const AdminProducts = () => {
  const { products, addProduct, updateProduct, deleteProduct } = useDemoStore();
  const [mode, setMode] = useState("new");
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [confirmId, setConfirmId] = useState(null);

  const visible = products.filter((product) => {
    if (statusFilter === "All") return true;
    if (statusFilter === "Active") return product.active !== false;
    return product.active === false;
  });
  const activeCount = products.filter((product) => product.active !== false).length;

  const update = (key) => (event) => {
    const value = key === "active" ? event.target.checked : event.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
    setError("");
    setFeedback(null);
  };

  const resetForm = () => {
    setMode("new");
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  };

  const startEdit = (product) => {
    setMode("edit");
    setEditingId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: String(product.price),
      pv: String(product.pv),
      size: product.size,
      description: product.description,
      highlights: (product.highlights || []).join("\n"),
      ingredients: product.ingredients || "",
      howToUse: product.howToUse || "",
      image: product.image,
      active: product.active !== false
    });
    setError("");
    setFeedback(null);
    window.setTimeout(() => {
      document.getElementById("product-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 40);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setFeedback(null);
    const payload = {
      ...form,
      price: Number(form.price),
      pv: Number(form.pv)
    };
    const result = mode === "edit" ? updateProduct(editingId, payload) : addProduct(payload);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setFeedback({
      type: "success",
      message:
        mode === "edit"
          ? `${payload.name} was updated. Storefront pages reflect the change immediately.`
          : `${payload.name} was added to the catalogue.`
    });
    resetForm();
  };

  const handleDelete = (product) => {
    deleteProduct(product.id);
    setConfirmId(null);
    if (editingId === product.id) {
      resetForm();
    }
    setFeedback({
      type: "success",
      message: `${product.name} was removed from the catalogue. Past orders keep their item details.`
    });
  };

  return (
    <div className="space-y-8">
      <Notice title="Product management (demo)">
        Products you add or edit appear immediately across the storefront, homepage, cart, and
        admin reports. Changes live in this browser tab only and reset when you refresh.
      </Notice>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total products" value={String(products.length)} change="Catalogue" />
        <StatCard label="Active products" value={String(activeCount)} change="Visible in shop" />
        <StatCard label="Draft products" value={String(products.length - activeCount)} change="Hidden from shop" />
        <StatCard label="Categories" value={String(categoryOptions.length)} change="Ranges" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr] xl:items-start">
        <Panel
          title="Product catalogue"
          description={`${visible.length} of ${products.length} products shown`}
        >
          <div className="space-y-4">
            <PillGroup
              options={statusFilters}
              value={statusFilter}
              onChange={setStatusFilter}
              label="Filter products by status"
            />

            {feedback ? <Alert tone="success">{feedback.message}</Alert> : null}

            <div className="relative overflow-x-auto rounded-2xl border border-base-200">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="bg-base-50">
                  <tr className="text-xs uppercase tracking-[0.15em] text-base-500">
                    <th scope="col" className="px-4 py-3 font-semibold">Product</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">Price</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">PV</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((product) => {
                    const isActive = product.active !== false;
                    return (
                      <tr key={product.id} className="border-t border-base-100 align-middle">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt=""
                              className="h-12 w-12 shrink-0 rounded-xl border border-base-200 object-cover"
                              loading="lazy"
                              decoding="async"
                            />
                            <div>
                              <p className="font-semibold text-base-900">{product.name}</p>
                              <p className="text-xs text-base-500">{product.size}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-base-600">{product.category}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-right font-semibold text-base-900">
                          {formatCurrency(product.price)}
                        </td>
                        <td className="px-4 py-3 text-right text-base-600">{product.pv} PV</td>
                        <td className="px-4 py-3">
                          <StatusBadge tone={isActive ? "success" : "muted"}>
                            {isActive ? "Active" : "Draft"}
                          </StatusBadge>
                        </td>
                        <td className="px-4 py-3">
                          {confirmId === product.id ? (
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-semibold text-base-700">Remove?</span>
                              <Button
                                size="sm"
                                onClick={() => handleDelete(product)}
                                aria-label={`Confirm removing ${product.name}`}
                              >
                                Confirm
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => setConfirmId(null)}
                              >
                                Cancel
                              </Button>
                            </div>
                          ) : (
                            <div className="flex flex-wrap gap-2">
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => startEdit(product)}
                                aria-label={`Edit ${product.name}`}
                              >
                                <Pencil className="h-3.5 w-3.5" /> Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => {
                                  updateProduct(product.id, { active: !isActive });
                                  setFeedback({
                                    type: "success",
                                    message: `${product.name} is now ${!isActive ? "active and visible" : "a hidden draft"} on the storefront.`
                                  });
                                }}
                                aria-label={`${isActive ? "Move" : "Publish"} ${product.name} ${isActive ? "to draft" : "to active"}`}
                              >
                                {isActive ? "Draft" : "Publish"}
                              </Button>
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => setConfirmId(product.id)}
                                aria-label={`Delete ${product.name}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" /> Delete
                              </Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {!visible.length ? (
              <p className="rounded-2xl border border-dashed border-base-300 bg-base-50 p-8 text-center text-sm text-base-500">
                No products match this filter.
              </p>
            ) : null}

            <p className="text-xs leading-relaxed text-base-500">
              Deleting a product removes it from the storefront and any open cart. Existing orders
              keep their saved item names and prices. Product Volume (PV) drives sample commission
              calculations on new orders.
            </p>
          </div>
        </Panel>

        <Panel
          id="product-form"
          title={mode === "edit" ? "Edit product" : "Add a product"}
          description={
            mode === "edit"
              ? "Update the catalogue details below"
              : "Create a new product for the storefront"
          }
          className="scroll-mt-28"
        >
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="product-name"
                label="Product name"
                className="sm:col-span-2"
                value={form.name}
                onChange={update("name")}
                placeholder="Evening Renewal Balm"
                required
              />
              <Select
                id="product-category"
                label="Category"
                value={form.category}
                onChange={update("category")}
              >
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </Select>
              <Input
                id="product-image"
                label="Image"
                value={form.image}
                onChange={update("image")}
                list="product-image-options"
                hint="Choose from the image library below."
                required
              />
              <datalist id="product-image-options">
                {productImageOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </datalist>
              <Input
                id="product-price"
                label="Price (USD)"
                type="number"
                min="1"
                step="0.01"
                value={form.price}
                onChange={update("price")}
                placeholder="58"
                required
              />
              <Input
                id="product-pv"
                label="Product Volume (PV)"
                type="number"
                min="1"
                step="1"
                value={form.pv}
                onChange={update("pv")}
                placeholder="47"
                required
              />
              <Input
                id="product-size"
                label="Size / format"
                className="sm:col-span-2"
                value={form.size}
                onChange={update("size")}
                placeholder="300 g · 30 servings"
                required
              />
              <Textarea
                id="product-description"
                label="Short description"
                rows={3}
                className="sm:col-span-2"
                value={form.description}
                onChange={update("description")}
                placeholder="One or two sentences for catalogue cards."
                required
              />
              <Textarea
                id="product-highlights"
                label="Key highlights"
                rows={3}
                className="sm:col-span-2"
                value={form.highlights}
                onChange={update("highlights")}
                hint="One highlight per line."
              />
              <Input
                id="product-ingredients"
                label="Ingredients"
                className="sm:col-span-2"
                value={form.ingredients}
                onChange={update("ingredients")}
                placeholder="Comma-separated ingredient summary"
              />
              <Textarea
                id="product-how-to-use"
                label="How to use"
                rows={2}
                className="sm:col-span-2"
                value={form.howToUse}
                onChange={update("howToUse")}
              />
            </div>

            <div className="flex items-center gap-3">
              <img
                src={form.image}
                alt="Selected product image preview"
                className="h-14 w-14 rounded-xl border border-base-200 object-cover"
                loading="lazy"
                decoding="async"
              />
              <label className="flex items-center gap-2 text-sm text-base-700">
                <input type="checkbox" checked={form.active} onChange={update("active")} className={checkClass} />
                Visible in the storefront
              </label>
            </div>

            {error ? <Alert tone="error">{error}</Alert> : null}

            <div className="flex flex-wrap gap-3">
              <Button type="submit">
                {mode === "edit" ? (
                  "Save changes"
                ) : (
                  <>
                    <Plus className="h-4 w-4" /> Add product
                  </>
                )}
              </Button>
              {mode === "edit" ? (
                <Button type="button" variant="secondary" onClick={resetForm}>
                  Cancel edit
                </Button>
              ) : null}
            </div>
          </form>
        </Panel>
      </div>
    </div>
  );
};

export default AdminProducts;

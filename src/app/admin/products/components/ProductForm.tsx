'use client';

import React, { useState } from 'react';
import '../../admin.css';

export const ProductForm: React.FC<{ isEdit?: boolean }> = ({ isEdit = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Fertilizers',
    subcategory: 'Organic',
    basePrice: '',
    discountPrice: '',
    bulkPrice: '',
    stock: '',
    sku: '',
    image: null as File | null,
    tags: '',
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Product data:', formData);
    // TODO: Submit to API
  };

  const subcategories: Record<string, string[]> = {
    Fertilizers: ['Organic', 'Chemical', 'Liquid'],
    Pesticides: ['Insecticides', 'Herbicides', 'Fungicides'],
    Tools: ['Hand Tools', 'Power Tools', 'Accessories'],
    Resources: ['Guides', 'Videos', 'Articles'],
  };

  return (
    <div className="product-form-container">
      <div className="page-header">
        <h1>{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
      </div>

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-section">
          <h3>Basic Information</h3>

          <div className="form-group">
            <label>Product Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter product name"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter product description"
              rows={4}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="Fertilizers">Fertilizers</option>
                <option value="Pesticides">Pesticides</option>
                <option value="Tools">Tools</option>
                <option value="Resources">Resources</option>
              </select>
            </div>

            <div className="form-group">
              <label>Subcategory</label>
              <select
                name="subcategory"
                value={formData.subcategory}
                onChange={handleInputChange}
              >
                {subcategories[formData.category as keyof typeof subcategories]?.map(
                  (sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>SKU (Stock Keeping Unit)</label>
            <input
              type="text"
              name="sku"
              value={formData.sku}
              onChange={handleInputChange}
              placeholder="e.g., FERT-001"
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Pricing & Inventory</h3>

          <div className="form-row">
            <div className="form-group">
              <label>Base Price (Rs.) *</label>
              <input
                type="number"
                name="basePrice"
                value={formData.basePrice}
                onChange={handleInputChange}
                placeholder="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Discount Price (Rs.)</label>
              <input
                type="number"
                name="discountPrice"
                value={formData.discountPrice}
                onChange={handleInputChange}
                placeholder="0"
              />
            </div>

            <div className="form-group">
              <label>Bulk Price (Rs.)</label>
              <input
                type="number"
                name="bulkPrice"
                value={formData.bulkPrice}
                onChange={handleInputChange}
                placeholder="0"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Stock Quantity *</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleInputChange}
              placeholder="0"
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Product Image</h3>

          <div className="form-group">
            <label>Upload Image</label>
            <div className="image-upload">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="file-input"
              />
              {imagePreview && (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Additional Information</h3>

          <div className="form-group">
            <label>Tags (comma-separated)</label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="e.g., organic, fertilizer, npk"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {isEdit ? 'Update Product' : 'Create Product'}
          </button>
          <a href="/admin/products" className="btn-secondary">
            Cancel
          </a>
        </div>
      </form>
    </div>
  );
};

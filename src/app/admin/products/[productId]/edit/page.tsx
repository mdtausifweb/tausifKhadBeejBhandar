'use client';

import { ProductForm } from '../../components/ProductForm';

interface Props {
  params: Promise<{
    productId: string;
  }>;
}

export default function EditProduct({ params }: Props) {
  return <ProductForm isEdit={true} />;
}

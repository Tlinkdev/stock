import { useState, type FormEvent } from "react";
import { z } from "zod";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { CATEGORIES, type Product } from "@/types/product";
import { PRODUCT_TYPE_MAX_LENGTH, resolveProductType } from "@/lib/product-types";
import {
  addProduct,
  updateProduct,
  useProductTypes,
  type ProductInput,
} from "@/store/productStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  name: z.string().trim().min(1, "Le nom du produit est obligatoire").max(120),
  productType: z
    .string()
    .trim()
    .min(1, "Le type de produit est obligatoire")
    .max(PRODUCT_TYPE_MAX_LENGTH, `${PRODUCT_TYPE_MAX_LENGTH} caractères maximum`),
  serialNumber: z.string().trim().min(1, "Le numéro de série est obligatoire").max(80),
  brand: z.string().trim().min(1, "La marque est obligatoire").max(80),
  category: z.enum(CATEGORIES, { message: "La catégorie de stock est obligatoire" }),
  description: z.string().max(500).optional(),
});

type Errors = Partial<Record<keyof ProductInput, string>>;

export function ProductForm({ product }: { product?: Product }) {
  const navigate = useNavigate();
  const isEdit = !!product;

  const [name, setName] = useState(product?.name ?? "");
  const [productType, setProductType] = useState<string>(product?.productType ?? "");
  const [newType, setNewType] = useState("");
  const [creatingType, setCreatingType] = useState(false);
  const knownTypes = useProductTypes();
  // Le type du produit édité reste sélectionnable même si la liste n'est pas encore chargée.
  const productTypes =
    product && !knownTypes.includes(product.productType)
      ? [...knownTypes, product.productType]
      : knownTypes;
  const [serialNumber, setSerialNumber] = useState(product?.serialNumber ?? "");
  const [brand, setBrand] = useState(product?.brand ?? "");
  const [category, setCategory] = useState<string>(product?.category ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse({
      name,
      productType: creatingType ? resolveProductType(newType, productTypes) : productType,
      serialNumber,
      brand,
      category,
      description: description || undefined,
    });

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ProductInput;
        if (!next[key]) next[key] = issue.message;
      }
    setErrors(next);
      toast.error("Veuillez corriger les erreurs et réessayer");
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const payload = parsed.data as ProductInput;
      if (isEdit && product) {
        await updateProduct(product.id, payload);
        toast.success("Produit mis à jour");
        navigate({ to: "/products/$id", params: { id: product.id } });
      } else {
        const created = await addProduct(payload);
        toast.success("Produit ajouté");
        navigate({ to: "/products/$id", params: { id: created.id } });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Erreur inconnue";
      toast.error(`Erreur : ${msg}`);
      console.error("Erreur détaillée:", err);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nom du produit" error={errors.name} required>
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="ex. Yealink T31G" />
        </Field>

        <Field label="Type de produit" error={errors.productType} required>
          {creatingType ? (
            <div className="flex gap-2">
              <Input
                autoFocus
                value={newType}
                onChange={(e) => setNewType(e.target.value)}
                maxLength={PRODUCT_TYPE_MAX_LENGTH}
                placeholder="ex. Caméra IP"
                aria-label="Nom du nouveau type"
              />
              <Button type="button" variant="outline" onClick={() => setCreatingType(false)}>
                Choisir dans la liste
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Select value={productType} onValueChange={setProductType}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un type" />
                </SelectTrigger>
                <SelectContent>
                  {productTypes.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button type="button" variant="outline" onClick={() => setCreatingType(true)}>
                <Plus className="h-4 w-4" />
                Nouveau type
              </Button>
            </div>
          )}
        </Field>

        <Field label="Numéro de série" error={errors.serialNumber} required>
          <Input
            value={serialNumber}
            onChange={(e) => setSerialNumber(e.target.value)}
            placeholder="ex. YLT31G-001"
          />
        </Field>

        <Field label="Marque" error={errors.brand} required>
          <Input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="ex. Yealink" />
        </Field>

        <Field label="Catégorie de stock" error={errors.category} required>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Sélectionner une catégorie" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field label="Description" error={errors.description}>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Notes optionnelles sur ce produit"
          rows={4}
        />
      </Field>

      <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-border">
        <Button asChild variant="outline" type="button">
          <Link to={isEdit && product ? "/products/$id" : "/products"} params={isEdit && product ? { id: product.id } : undefined}>
            Annuler
          </Link>
        </Button>
        <Button type="submit" disabled={submitting} className="bg-primary text-primary-foreground hover:bg-primary/90">
          {isEdit ? "Enregistrer les modifications" : "Enregistrer le produit"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm">
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

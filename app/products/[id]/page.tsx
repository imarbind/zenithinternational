import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, CheckCircle, Pill, FileText, Info, ArrowRight } from "lucide-react"
import { products } from "@/lib/products-data"

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3)

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Breadcrumb */}
      <section className="pt-24 pb-4 bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
              Home
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/products" className="text-muted-foreground hover:text-foreground transition-colors">
              Products
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Hero */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Product Image */}
            <div className="relative">
              <div className="relative aspect-square bg-gradient-to-br from-primary/5 to-primary/10 rounded-3xl overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-contain p-8"
                  priority
                />
              </div>
              <div className="absolute top-4 left-4">
                <Badge className="bg-primary text-primary-foreground">{product.category}</Badge>
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="outline" className="text-primary border-primary">
                  {product.highlight}
                </Badge>
                <Badge variant="secondary">Australian Made</Badge>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{product.name}</h1>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{product.description}</p>

              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Pill className="w-5 h-5 text-primary" />
                    Contents
                  </h3>
                  <p className="text-muted-foreground">{product.contents}</p>
                </CardContent>
              </Card>

              <Card className="mb-8 border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-primary" />
                    Recommended Dosage
                  </h3>
                  <p className="text-muted-foreground">{product.dosage}</p>
                </CardContent>
              </Card>

              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="bg-primary text-primary-foreground">
                  <Link href="/contact">Inquire About This Product</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/products">Browse More Products</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <Tabs defaultValue="indications" className="w-full">
            <TabsList className="grid w-full max-w-lg grid-cols-3 mx-auto mb-8">
              <TabsTrigger value="indications">Indications</TabsTrigger>
              <TabsTrigger value="benefits">Benefits</TabsTrigger>
              <TabsTrigger value="info">More Info</TabsTrigger>
            </TabsList>

            <TabsContent value="indications" className="mt-8">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Indications</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {product.indications.map((indication, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{indication}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="benefits" className="mt-8">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Key Benefits</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {product.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="info" className="mt-8">
              <Card>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Additional Information</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <Info className="w-6 h-6 text-primary flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Quality Assurance</h4>
                        <p className="text-muted-foreground">
                          All Zifam Pinnacle products are manufactured in Australia under strict TGA (Therapeutic Goods
                          Administration) standards, ensuring the highest quality and safety for consumers.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Info className="w-6 h-6 text-primary flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Storage</h4>
                        <p className="text-muted-foreground">
                          Store below 25°C in a cool, dry place. Keep out of reach of children. Do not use if seal is
                          broken or missing.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Info className="w-6 h-6 text-primary flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Disclaimer</h4>
                        <p className="text-muted-foreground">
                          This product is a dietary supplement and is not intended to diagnose, treat, cure, or prevent
                          any disease. Consult your healthcare professional before taking any supplements, especially if
                          pregnant, breastfeeding, or taking medications.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-foreground">Related Products</h2>
              <Link
                href={`/products?category=${product.category}`}
                className="text-primary hover:text-primary/80 flex items-center gap-2 text-sm font-medium"
              >
                View All {product.category}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`}>
                  <Card className="group overflow-hidden border-border hover:border-primary/30 transition-all duration-300 h-full">
                    <CardContent className="p-0">
                      <div className="relative h-48 bg-gradient-to-br from-primary/5 to-primary/10 overflow-hidden">
                        <Image
                          src={relatedProduct.image || "/placeholder.svg"}
                          alt={relatedProduct.name}
                          fill
                          className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-5">
                        <Badge variant="secondary" className="text-xs mb-2">
                          {relatedProduct.category}
                        </Badge>
                        <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                          {relatedProduct.name}
                        </h3>
                        <p className="text-muted-foreground text-sm line-clamp-2">{relatedProduct.shortDescription}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}

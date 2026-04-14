import { PageContainer } from "@/app/components/OtherPages/PageContainer"

export const metadata = {
  title: "Terms & Conditions | Master Lather",
  description: "Read the terms and conditions of using the Master Lather website."
}

export default function TermsPage() {
  return (
    <PageContainer title="Terms & Conditions">
      <p className="text-gray-700 leading-relaxed mb-6">
        Welcome to <strong>Master Lather</strong>. By accessing or using our website and services, you agree to comply with and be bound by the following terms and conditions.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            1. Use of Website
          </h2>
          <p className="text-gray-600">
            This website is intended for lawful use only. You agree not to misuse our services or attempt unauthorized access to our systems or user accounts.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            2. Intellectual Property
          </h2>
          <p className="text-gray-600">
            All content on this website, including designs, text, graphics, logos, and images, is the property of Master Lather and protected by intellectual property laws. Unauthorized use of any materials is strictly prohibited.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            3. Product Information & Pricing
          </h2>
          <p className="text-gray-600">
            We strive to display our leather products as accurately as possible. However, the exact color or texture may vary depending on your screen settings or the natural characteristics of leather. Prices and availability are subject to change without notice.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            4. Orders & Payments
          </h2>
          <p className="text-gray-600">
            By placing an order, you represent that all information provided is accurate and you are authorized to use the payment method. We reserve the right to refuse or cancel any order at our discretion.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            5. Shipping & Delivery
          </h2>
          <p className="text-gray-600">
            Delivery dates provided are estimates only. Master Lather is not responsible for any delays caused by third-party shipping carriers or unforeseen circumstances.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            6. Limitation of Liability
          </h2>
          <p className="text-gray-600">
            In no event shall Master Lather be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use our website or products.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            7. Changes to Terms
          </h2>
          <p className="text-gray-600">
            We reserve the right to update or modify these terms at any time without prior notice. Continued use of the website following any changes constitutes your acceptance of the revised terms.
          </p>
        </section>
      </div>

      <p className="text-xs text-gray-400 mt-12 border-t pt-4">
        Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
      </p>
    </PageContainer>
  )
}

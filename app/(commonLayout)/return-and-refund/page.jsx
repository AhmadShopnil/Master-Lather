import { PageContainer } from "@/app/components/OtherPages/PageContainer"

export const metadata = {
  title: "Return & Refund Policy | Master Lather",
  description: "Learn about our return and refund policies for Master Lather products."
}

export default function RefundPolicyPage() {
  return (
    <PageContainer title="Return & Refund Policy">
      <p className="text-gray-700 leading-relaxed mb-6">
        At <strong>Master Lather</strong>, we strive to provide the highest quality leather goods and ensure customer satisfaction. Please read our return and refund policy carefully.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold text-secondary mb-3 flex items-center gap-2">
            1. Non-Returnable Items
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-600">
            <li>Used or damaged products after delivery</li>
            <li>Customized or personalized leather items</li>
            <li>Items without original packaging and tags</li>
            <li>Products purchased during special clearance or final sales</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            2. Eligible Returns
          </h2>
          <p className="text-gray-600">
            Returns are accepted for unused items in original packaging if the product delivered is damaged, has manufacturing defects, or is different from what was ordered.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            3. Return Timeframe
          </h2>
          <p className="text-gray-600">
            Any issues or return requests must be reported within <strong>7 days</strong> of receiving your delivery. After this period, we cannot guarantee a return or refund.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            4. Refund Process
          </h2>
          <p className="text-gray-600">
            Once your return is received and inspected, we will notify you of the approval or rejection of your refund. Approved refunds will be processed via the original payment method or store credit within 7–10 business days.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-secondary mb-3">
            5. Contact Us
          </h2>
          <p className="text-gray-600 leading-relaxed">
            For any questions regarding returns and refunds, please reach out to our customer care team:<br />
            <span className="font-semibold text-primary">Email:</span> support@masterlather.com <br />
            <span className="font-semibold text-primary">Phone:</span> +880 1XXX-XXXXXX
          </p>
        </section>
      </div>

      <p className="text-xs text-gray-400 mt-12 border-t pt-4">
        Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
      </p>
    </PageContainer>
  )
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            About SKLM
          </h1>

          <div className="prose prose-lg mx-auto">
            <p className="text-xl text-gray-600 mb-6">
              Welcome to SKLM, your trusted partner for quality products and
              exceptional service.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Our Story
            </h2>
            <p className="text-gray-600 mb-6">
              Founded with a vision to provide customers with the best products
              and service experience, SKLM has grown to become a trusted name in
              the industry. We believe in quality, reliability, and putting our
              customers first.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 mb-6">
              To deliver exceptional products and services that exceed customer
              expectations while maintaining the highest standards of quality
              and integrity.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-6">
              <li>Quality-assured products</li>
              <li>Fast and reliable delivery</li>
              <li>24/7 customer support</li>
              <li>Competitive pricing</li>
              <li>Satisfaction guarantee</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

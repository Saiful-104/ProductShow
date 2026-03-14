import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">About Us</h1>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <p className="text-lg text-gray-700 mb-6">
              Welcome to ProductShow, your number one source for quality products. We're dedicated to providing you the very best products, with an emphasis on quality, customer service, and uniqueness.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Founded in 2024, ProductShow has come a long way from its beginnings. When we first started out, our passion for providing the best products drove us to start our own business.
            </p>
            <p className="text-lg text-gray-700">
              We hope you enjoy our products as much as we enjoy offering them to you. If you have any questions or comments, please don't hesitate to contact us.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
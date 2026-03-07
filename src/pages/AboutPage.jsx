import { Card, CardContent } from "../components/ui/card"

export default function AboutPage() {
  return (
    <div className="relative min-h-screen flex items-center justify-center text-white">
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <Card className="bg-black/60 border-none backdrop-blur-md text-white rounded-2xl shadow-2xl">
          <CardContent className="p-10 space-y-6">

            <h1 className="text-4xl font-bold text-center">
              About Our Company
            </h1>

            <p className="text-lg text-gray-300 text-center">
              We deliver modern IT solutions including web development,
              mobile apps, cloud services, and digital transformation.
            </p>

            <div className="grid md:grid-cols-3 gap-6 pt-6">

              <div>
                <h3 className="text-xl font-semibold mb-2">Mission</h3>
                <p className="text-gray-400">
                  To empower businesses with reliable technology.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Vision</h3>
                <p className="text-gray-400">
                  Become a trusted global IT partner.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">Values</h3>
                <p className="text-gray-400">
                  Innovation, Integrity, Excellence, Customer Focus.
                </p>
              </div>

            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  )
}
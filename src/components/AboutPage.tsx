import { MapPin, Users, Calendar, Search, Navigation, PlusCircle } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div
        className="bg-gradient-to-br from-slate-800 to-slate-900 text-white py-20 px-4"
        style={{
          backgroundImage:
            'linear-gradient(rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.95)), url(https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <MapPin className="w-16 h-16 mx-auto mb-6 text-blue-400" />
          <h1 className="text-5xl font-bold mb-4">About Campus Explorer</h1>
          <p className="text-xl text-slate-300">
            Your interactive guide to discovering everything campus has to offer
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
          <p className="text-slate-700 text-lg leading-relaxed mb-4">
            Campus Explorer is designed to help students, faculty, and visitors navigate and discover
            all the amazing locations and events across campus. Whether you're looking for the perfect
            study spot, trying to find the best dining options, or want to stay updated on campus
            events, we've got you covered.
          </p>
          <p className="text-slate-700 text-lg leading-relaxed">
            Built by students, for students, this platform makes it easy to share and discover the
            hidden gems that make our campus special.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Explore</h3>
              <p className="text-slate-600">
                Browse the interactive map to discover locations, filter by category, and search for
                specific spots on campus.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <PlusCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Contribute</h3>
              <p className="text-slate-600">
                Found a great spot? Add it to the map! Share your favorite locations and help others
                discover new places.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Navigation className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Navigate</h3>
              <p className="text-slate-600">
                Get directions to any location with one click. Never get lost on campus again with
                integrated navigation.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Campus Information</h2>
          <div className="space-y-4 text-slate-700">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Location</h3>
                <p>Main Campus, Downtown District</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Users className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Community</h3>
                <p>Serving over 15,000 students and faculty members</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Calendar className="w-6 h-6 text-orange-600 mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Events</h3>
                <p>Hundreds of events throughout the academic year</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl shadow-md p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Get Involved</h2>
          <p className="text-blue-100 text-lg mb-6">
            Have feedback or suggestions? Want to contribute to making Campus Explorer even better?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:campus.explorer@university.edu"
              className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Contact Us
            </a>
            <a
              href="#"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors border-2 border-white"
            >
              Join Our Team
            </a>
          </div>
        </div>

        <div className="mt-12 text-center text-slate-600">
          <p className="mb-2">Campus Explorer v1.0</p>
          <p>Built with care by students, for students</p>
        </div>
      </div>
    </div>
  );
}

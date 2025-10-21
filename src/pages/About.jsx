const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Giới thiệu về MyApp
            </h1>
            <p className="text-xl text-gray-600">
              Tìm hiểu về công nghệ và tầm nhìn đằng sau ứng dụng
            </p>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Câu chuyện của chúng tôi
              </h2>
              <div className="prose prose-lg">
                <p className="text-gray-600 mb-4">
                  MyApp được tạo ra với mục tiêu cung cấp một nền tảng hiện đại, 
                  nhanh chóng và dễ sử dụng cho các nhà phát triển React.
                </p>
                <p className="text-gray-600 mb-4">
                  Chúng tôi sử dụng những công nghệ tiên tiến nhất như Vite, 
                  TailwindCSS, và React Router để đảm bảo trải nghiệm phát triển tốt nhất.
                </p>
                <p className="text-gray-600">
                  Với kiến trúc component-based và modern tooling, MyApp giúp bạn 
                  xây dựng ứng dụng web một cách nhanh chóng và hiệu quả.
                </p>
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Thống kê dự án</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Components:</span>
                  <span className="font-semibold">15+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Pages:</span>
                  <span className="font-semibold">5+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Dependencies:</span>
                  <span className="font-semibold">12+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Build time:</span>
                  <span className="font-semibold">&lt; 2s</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tech Stack */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Công nghệ sử dụng
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-blue-600">R</span>
                </div>
                <h3 className="font-semibold">React</h3>
                <p className="text-sm text-gray-600">UI Library</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-purple-600">V</span>
                </div>
                <h3 className="font-semibold">Vite</h3>
                <p className="text-sm text-gray-600">Build Tool</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-cyan-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-cyan-600">T</span>
                </div>
                <h3 className="font-semibold">Tailwind</h3>
                <p className="text-sm text-gray-600">CSS Framework</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold text-green-600">JS</span>
                </div>
                <h3 className="font-semibold">JavaScript</h3>
                <p className="text-sm text-gray-600">Programming Language</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
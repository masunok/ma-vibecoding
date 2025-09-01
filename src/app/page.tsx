export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-purple-950 dark:via-pink-950 dark:to-orange-950">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mb-6 shadow-xl">
              <span className="text-4xl font-bold text-white">🌽</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
              마선옥수수의<br />바이브코딩
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
              🎵 재미있게 배우는 프로그래밍 🎵
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              코딩을 음악처럼, 예술처럼! 마선옥수수와 함께 바이브 넘치는 코딩의 세계로 떠나보세요.
              지루한 이론은 그만, 실전 중심의 재미있는 프로그래밍 여행이 시작됩니다.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-4 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all duration-300">
              🚀 강의 시작하기
            </button>
            <button className="border-2 border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300">
              📚 커리큘럼 보기
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white/50 dark:bg-black/20 backdrop-blur-sm py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              바이브코딩이란? 🤔
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              단순히 코드를 작성하는 것이 아닌, 코딩에 바이브를 더해 창조적이고 즐거운 경험으로 만드는 새로운 학습 방법입니다.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center p-8 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">창의적 접근</h3>
              <p className="text-gray-600 dark:text-gray-400">
                프로그래밍을 예술처럼 접근하여 창의성과 상상력을 기르는 코딩 방법론
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-4xl mb-4">🎵</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">리듬감 있는 학습</h3>
              <p className="text-gray-600 dark:text-gray-400">
                음악적 요소를 더해 지루하지 않고 흥미진진한 프로그래밍 학습 경험
              </p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">실전 중심</h3>
              <p className="text-gray-600 dark:text-gray-400">
                이론보다는 실제 프로젝트를 통해 바로 써먹을 수 있는 실무 스킬 습득
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              왜 바이브코딩일까요? 🌟
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">🎯</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">실무 중심 커리큘럼</h3>
                  <p className="text-gray-600 dark:text-gray-400">현업에서 바로 사용할 수 있는 기술과 패턴을 중심으로 구성된 실용적인 강의</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">💡</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">창의적 문제해결</h3>
                  <p className="text-gray-600 dark:text-gray-400">고정관념을 깨는 새로운 접근법으로 프로그래밍 사고력을 향상</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl">🤝</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">커뮤니티 기반 학습</h3>
                  <p className="text-gray-600 dark:text-gray-400">함께 성장하는 바이브코딩 커뮤니티에서 동료들과 소통하며 학습</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-2xl p-8 text-center">
              <div className="text-6xl mb-6">🌽</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">마선옥수수와 함께</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                10년 경력의 시니어 개발자가 직접 전수하는 생생한 현업 경험과 노하우
              </p>
              <div className="flex justify-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                <span>#풀스택개발</span>
                <span>#클린코드</span>
                <span>#아키텍처</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="bg-white/50 dark:bg-black/20 backdrop-blur-sm py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              커리큘럼 🎓
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              초보자부터 고급 개발자까지, 단계별로 성장할 수 있는 체계적인 커리큘럼
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold mr-4">1</div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">바이브코딩 기초</h3>
                <span className="ml-auto bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">초급</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-3">
                프로그래밍의 기본 개념부터 바이브코딩 철학까지, 즐겁게 시작하는 코딩 여행
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-2 py-1 rounded text-sm">변수와 함수</span>
                <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-2 py-1 rounded text-sm">제어문</span>
                <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-2 py-1 rounded text-sm">데이터 구조</span>
              </div>
            </div>
            
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold mr-4">2</div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">웹 개발의 바이브</h3>
                <span className="ml-auto bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">중급</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-3">
                HTML, CSS, JavaScript를 활용한 인터랙티브 웹 페이지 제작과 모던 프레임워크 활용
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-sm">React</span>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-sm">Next.js</span>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-sm">TypeScript</span>
              </div>
            </div>
            
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold mr-4">3</div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200">풀스택 바이브 마스터</h3>
                <span className="ml-auto bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full text-sm">고급</span>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-3">
                백엔드, 데이터베이스, 배포까지! 완전한 웹 애플리케이션 개발 능력 완성
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-2 py-1 rounded text-sm">Node.js</span>
                <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-2 py-1 rounded text-sm">Database</span>
                <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-2 py-1 rounded text-sm">배포/운영</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-3xl p-12 text-white">
            <h2 className="text-4xl font-bold mb-6">
              지금 바로 바이브코딩을 시작하세요! 🚀
            </h2>
            <p className="text-xl mb-8 opacity-90">
              마선옥수수와 함께하는 특별한 코딩 여행에 합류하고,<br />
              여러분의 프로그래밍 실력을 한 단계 업그레이드하세요!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button className="bg-white text-purple-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all duration-300">
                📞 무료 상담 신청
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-purple-600 font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300">
                📋 커리큘럼 다운로드
              </button>
            </div>
            
            <div className="flex justify-center space-x-8 text-sm opacity-80">
              <div className="flex items-center space-x-2">
                <span>⭐</span>
                <span>수강생 만족도 98%</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🎯</span>
                <span>취업률 95%</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>🤝</span>
                <span>평생 커뮤니티 지원</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <div className="mb-6">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl">🌽</span>
              </div>
              <h3 className="text-xl font-bold text-white">마선옥수수의 바이브코딩</h3>
            </div>
            
            <div className="flex justify-center space-x-6 mb-6">
              <a href="#" className="hover:text-purple-400 transition-colors">📧 이메일</a>
              <a href="#" className="hover:text-purple-400 transition-colors">💬 디스코드</a>
              <a href="#" className="hover:text-purple-400 transition-colors">📺 유튜브</a>
              <a href="#" className="hover:text-purple-400 transition-colors">📷 인스타그램</a>
            </div>
            
            <p className="text-sm text-gray-500">
              © 2024 마선옥수수의 바이브코딩. 모든 권리 보유. 함께 성장하는 개발자 커뮤니티.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

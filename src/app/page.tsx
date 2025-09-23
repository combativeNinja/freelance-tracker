import Navbar from "@/app/components/navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float-slow"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-pink-400 to-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-25 animate-float-medium"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float-fast"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float-slow"></div>
        <div className="absolute top-1/3 left-1/2 w-36 h-36 bg-gradient-to-r from-indigo-400 to-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-15 animate-float-medium"></div>

        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-purple-900/5 to-transparent animate-pulse"></div>
      </div>
      <Navbar />
      <div className="relative z-10 pt-16 pb-2">
        <div className="max-w-7xl mx-auto px-4">
          {/* HOMECOMPENET */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 mt-5">
            <div className="gradient-border glass-card hover-lift cursor-pointer">
              <div className="gradient-border-inner glass-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">
                      Total Earnings
                    </p>
                    <p className="text-white text-2xl font-bold">$12,450</p>
                    <p className="text-emerald-400 text-sm font-semibold">
                      +15% from last month
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="gradient-border glass-card hover-lift cursor-pointer">
              <div className="gradient-border-inner glass-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">
                      Active Projects
                    </p>
                    <p className="text-white text-2xl font-bold">8</p>
                    <p className="text-blue-400 text-sm font-semibold">
                      3 due this week
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="gradient-border glass-card hover-lift cursor-pointer">
              <div className="gradient-border-inner glass-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">
                      Hours This Week
                    </p>
                    <p className="text-white text-2xl font-bold">32.5</p>
                    <p className="text-purple-400 text-sm font-semibold">
                      Goal: 40 hours
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
            <div className="gradient-border glass-card hover-lift cursor-pointer">
              <div className="gradient-border-inner glass-card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">
                      Client Rating
                    </p>
                    <p className="text-white text-2xl font-bold">4.9</p>
                    <p className="text-yellow-400 text-sm font-semibold">
                      47 reviews
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4  ">
          <div className="lg:col-span-2 glass-card rounded-xl shadow-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                  <h2 className="text-white text-xl font-semibold">Recent Projects</h2>
                  <button className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">View All →</button>
              </div>
              <div className="space-y-4">
                  <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 hover:border-indigo-500/50 hover:shadow-lg transition-all duration-200 cursor-pointer">
                      <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"></path>
                                  </svg>
                              </div>
                              <div>
                                  <h3 className="text-white font-medium">Website Design</h3>
                                  <p className="text-gray-400 text-sm">TechCorp Inc.</p>
                              </div>
                          </div>
                          <div className="text-right">
                              <p className="text-white font-semibold">$2,500</p>
                              <span className="inline-block px-2 py-1 bg-green-900/50 text-green-400 text-xs font-medium rounded-full border border-green-500/30">In Progress</span>
                          </div>
                      </div>
                  </div>

                  <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 hover:border-indigo-500/50 hover:shadow-lg transition-all duration-200 cursor-pointer">
                      <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                                  </svg>
                              </div>
                              <div>
                                  <h3 className="text-white font-medium">Mobile App UI</h3>
                                  <p className="text-gray-400 text-sm">StartupXYZ</p>
                              </div>
                          </div>
                          <div className="text-right">
                              <p className="text-white font-semibold">$3,200</p>
                              <span className="inline-block px-2 py-1 bg-yellow-900/50 text-yellow-400 text-xs font-medium rounded-full border border-yellow-500/30">Review</span>
                          </div>
                      </div>
                  </div>

                  <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 hover:border-indigo-500/50 hover:shadow-lg transition-all duration-200 cursor-pointer">
                      <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"></path>
                                  </svg>
                              </div>
                              <div>
                                  <h3 className="text-white font-medium">Brand Identity</h3>
                                  <p className="text-gray-400 text-sm">Creative Agency</p>
                              </div>
                          </div>
                          <div className="text-right">
                              <p className="text-white font-semibold">$1,800</p>
                              <span className="inline-block px-2 py-1 bg-blue-900/50 text-blue-400 text-xs font-medium rounded-full border border-blue-500/30">Completed</span>
                          </div>
                      </div>
                  </div>
              </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
              {/* Quick Actions */}
              <div className="glass-card rounded-xl shadow-2xl p-6">
                  <h2 className="text-white text-lg font-semibold mb-4">Quick Actions</h2>
                  <div className="space-y-3">
                      <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg p-3 font-medium transition-all duration-200 flex items-center justify-center space-x-2 hover:scale-105 shadow-lg">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                          </svg>
                          <span>New Project</span>
                      </button>
                      <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-lg p-3 font-medium transition-all duration-200 flex items-center justify-center space-x-2 hover:scale-105 shadow-lg">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                          </svg>
                          <span>Track Time</span>
                      </button>
                      <button className="w-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-lg p-3 font-medium transition-all duration-200 flex items-center justify-center space-x-2 hover:scale-105 shadow-lg">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                          </svg>
                          <span>Send Invoice</span>
                      </button>
                  </div>
              </div>

              {/* Upcoming Deadlines */}
              <div className="glass-card rounded-xl shadow-2xl p-6">
                  <h2 className="text-white text-lg font-semibold mb-4">Upcoming Deadlines</h2>
                  <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-red-900/30 rounded-lg border border-red-500/30">
                          <div>
                              <p className="text-white font-medium text-sm">Website Mockups</p>
                              <p className="text-gray-400 text-xs">Tomorrow</p>
                          </div>
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-yellow-900/30 rounded-lg border border-yellow-500/30">
                          <div>
                              <p className="text-white font-medium text-sm">App Prototype</p>
                              <p className="text-gray-400 text-xs">Friday</p>
                          </div>
                          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-green-900/30 rounded-lg border border-green-500/30">
                          <div>
                              <p className="text-white font-medium text-sm">Logo Concepts</p>
                              <p className="text-gray-400 text-xs">Next Week</p>
                          </div>
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      </div>
                  </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}

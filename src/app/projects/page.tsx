import Layout from "../components/Layout";

export default function Projects(){
    return (
        <Layout>
            <div className="pt-16 pb-8">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h1 className="text-xl font-bold text-white mb-1">
                                My <span className="gradient-text">Projects</span>
                            </h1>
                            <p className="text-xs text-gray-400">Track and manage your work</p>
                        </div>
                    </div>

                    <div className="glass-effect rounded-xl p-4 mb-4">
                        <div className="flex items-center justify-between">
                            <button id="filterToggle" className="flex items-center space-x-2 text-gray-300 hover:text-white transition-all duration-200">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
                                </svg>
                                <span className="font-medium text-sm">Filters</span>
                                <svg id="filterArrow" className="w-4 h-4 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                </svg>
                            </button>
                            <div className="text-gray-400 text-sm">
                                <span id="activeFilters">No filters applied</span>
                            </div>
                        </div>
                        
                        <div id="filterContent" className="overflow-hidden transition-all duration-300 ease-in-out" style={{maxHeight: '0'}}>
                            <div className="pt-4 border-t border-white/10 mt-4">
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <div className="relative flex-1">
                                        <input type="text" id="searchInput" placeholder="Search projects..." className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 pl-10 text-white text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200" />
                                        <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                                        </svg>
                                    </div>
                                    <select id="statusFilter" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]">
                                        <option value="all">All Status</option>
                                        <option value="active">Active</option>
                                        <option value="completed">Completed</option>
                                        <option value="on hold">On Hold</option>
                                    </select>
                                    <button id="clearFilters" className="px-4 py-2.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg text-sm transition-all duration-200 whitespace-nowrap">
                                        Clear All
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-effect rounded-xl overflow-hidden shadow-xl">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-white/5 border-b border-white/10">
                                    <tr>
                                        <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs uppercase tracking-wider">Project</th>
                                        <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs uppercase tracking-wider">Client</th>
                                        <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs uppercase tracking-wider">Status</th>
                                        <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs uppercase tracking-wider">Progress</th>
                                        <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs uppercase tracking-wider">Due Date</th>
                                        <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs uppercase tracking-wider">Value</th>
                                        <th className="text-left py-3 px-4 text-gray-300 font-medium text-xs uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    <tr className="table-row cursor-pointer">
                                        <td className="py-3 px-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                                                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9"></path>
                                                    </svg>
                                                </div>
                                                <p className="text-white font-medium text-sm">E-commerce Redesign</p>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <p className="text-white font-medium text-sm">TechCorp</p>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full text-xs font-medium">Active</span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="w-20 h-1.5 progress-bar rounded-full">
                                                <div className="progress-fill rounded-full" style={{width: '85%'}}></div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <p className="text-red-400 font-medium text-sm">Dec 15</p>
                                        </td>
                                        <td className="py-3 px-4">
                                            <p className="text-white font-bold text-sm">$8,500</p>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center space-x-1">
                                                <button className="action-btn p-1.5 text-gray-400 hover:text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all duration-200">
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                                    </svg>
                                                </button>
                                                <button className="action-btn p-1.5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/20 rounded-lg transition-all duration-200">
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>

                                    <tr className="table-row cursor-pointer">
                                        <td className="py-3 px-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center">
                                                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                                                    </svg>
                                                </div>
                                                <p className="text-white font-medium text-sm">Mobile Banking App</p>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <p className="text-white font-medium text-sm">FinanceBank</p>
                                        </td>
                                        <td className="py-3 px-4">
                                            <span className="bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-full text-xs font-medium">Completed</span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="w-20 h-1.5 progress-bar rounded-full">
                                                <div className="progress-fill rounded-full" style={{width: '100%'}}></div>
                                            </div>
                                        </td>
                                        <td className="py-3 px-4">
                                            <p className="text-emerald-400 font-medium text-sm">Delivered</p>
                                        </td>
                                        <td className="py-3 px-4">
                                            <p className="text-white font-bold text-sm">$12,000</p>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center space-x-1">
                                                <button className="action-btn p-1.5 text-gray-400 hover:text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all duration-200">
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                                                    </svg>
                                                </button>
                                                <button className="action-btn p-1.5 text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/20 rounded-lg transition-all duration-200">
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                                    </svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                        <div className="text-gray-400 text-sm">
                            Showing <span className="text-white font-medium">1-2</span> of <span className="text-white font-medium">12</span> projects
                        </div>
                        <div className="flex items-center space-x-1">
                            <button className="px-3 py-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg text-sm transition-all duration-200">
                                Previous
                            </button>
                            <button className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium text-sm">1</button>
                            <button className="px-3 py-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg text-sm transition-all duration-200">2</button>
                            <button className="px-3 py-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg text-sm transition-all duration-200">3</button>
                            <button className="px-3 py-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg text-sm transition-all duration-200">
                                Next
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
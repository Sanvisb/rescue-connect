import { useState, useEffect } from 'react'
import { ShieldCheck, Plus, Heart, Award, FileText, Search } from 'lucide-react'
import { getBreedingListings, type BreedingListing } from '../../services/breedingService'
import BreedingListingCard from './BreedingListingCard'
import AddBreedingListingModal from './AddBreedingListingModal'

const EthicalBreeding = () => {
    const [listings, setListings] = useState<BreedingListing[]>([])
    const [loading, setLoading] = useState(true)
    const [showModal, setShowModal] = useState(false)

    useEffect(() => {
        fetchListings()
    }, [])

    const fetchListings = async () => {
        try {
            const data = await getBreedingListings()
            setListings(data)
        } catch (error) {
            console.error('Error fetching listings:', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1450778869180-41d0601e046e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] opacity-10 bg-cover bg-center"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                            <ShieldCheck className="w-4 h-4 text-green-400" />
                            <span className="text-sm font-medium text-green-50">Verified & Trusted Partners</span>
                        </div>
                        <h1 className="text-5xl font-bold mb-6 leading-tight">
                            Find Your Perfect Companion from <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Ethical Breeders</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                            We connect you with verified breeders who prioritize the health, happiness, and welfare of their animals above all else. Every listing is screened for compliance with ethical standards.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={() => setShowModal(true)}
                                className="px-8 py-4 bg-white text-indigo-900 rounded-2xl font-bold hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
                            >
                                <Plus className="w-5 h-5" />
                                List Your Animal
                            </button>
                            <button className="px-8 py-4 bg-indigo-600/50 backdrop-blur-sm border border-indigo-400/50 text-white rounded-2xl font-bold hover:bg-indigo-600/70 transition-all flex items-center gap-2">
                                <Search className="w-5 h-5" />
                                Browse Listings
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Trust Indicators */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-50 rounded-xl">
                                <Heart className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Health Guaranteed</h3>
                                <p className="text-gray-600 text-sm">All animals come with comprehensive health checks and vaccination records.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-purple-50 rounded-xl">
                                <Award className="w-6 h-6 text-purple-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Verified Breeders</h3>
                                <p className="text-gray-600 text-sm">Every breeder is vetted for ethical practices and proper facility standards.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-indigo-50 rounded-xl">
                                <FileText className="w-6 h-6 text-indigo-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Transparent Records</h3>
                                <p className="text-gray-600 text-sm">Full access to lineage, medical history, and breeding documentation.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Safety Warning */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-4">
                    <ShieldCheck className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                        <h4 className="font-bold text-amber-900 text-sm mb-1">Buyer Safety Notice</h4>
                        <p className="text-amber-800 text-sm">
                            While we require breeders to upload AWBI certificates, we recommend independently verifying the breeder's registration number with the Animal Welfare Board of India before making any payments.
                        </p>
                    </div>
                </div>
            </div>

            {/* Listings Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Available Animals</h2>
                    <div className="flex gap-2">
                        {/* Filter buttons could go here */}
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                        <p className="text-gray-500">Loading available companions...</p>
                    </div>
                ) : listings.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Search className="w-10 h-10 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Listings Found</h3>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">There are currently no animals listed. Check back later or be the first to list an ethical breeding opportunity.</p>
                        <button
                            onClick={() => setShowModal(true)}
                            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
                        >
                            Create First Listing
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {listings.map(listing => (
                            <BreedingListingCard key={listing._id} listing={listing} />
                        ))}
                    </div>
                )}
            </div>

            {showModal && (
                <AddBreedingListingModal
                    onClose={() => setShowModal(false)}
                    onSuccess={fetchListings}
                />
            )}
        </div>
    )
}

export default EthicalBreeding

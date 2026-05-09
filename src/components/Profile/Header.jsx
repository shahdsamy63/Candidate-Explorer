import React from 'react'
import { MapPin, Briefcase } from "lucide-react";
import { Link } from 'react-router-dom';

export default function Header({ candidate }) {
    return (
        <>
            <Link to='/' className="text-purple-300 hover:text-pink-300/70 font-bold  ">
                ← Back to Discovery
            </Link>



            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mt-15">


                <div className="flex items-start justify-between flex-wrap gap-5">

                    <div className="flex items-center gap-5">

                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-2xl font-bold">
                            {candidate.fullName.charAt(0)}
                        </div>

                        <div>

                            <h1 className="text-3xl font-bold">
                                {candidate.fullName}
                            </h1>

                            <p className="text-gray-400 mt-1">
                                {candidate.headline}
                            </p>

                            <div className="flex flex-wrap gap-5 mt-5 text-sm text-gray-300">

                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-purple-400" />
                                    {candidate.location}
                                </div>

                                <div className="flex items-center gap-2">
                                    <Briefcase className="w-4 h-4 text-blue-400" />
                                    {candidate.yearsOfExperience}y Exp.
                                </div>

                                <div>
                                    {candidate.availability}
                                </div>

                            </div>

                        </div>

                    </div>

            <div className="px-4 py-1.5 rounded-2xl text-xl text-white bg-green-800/90 border border-green-400/70 backdrop-blur-sm shadow-lg shadow-green-500/10">
                        {candidate.score}%
                    </div>

                </div>

            </div>

        </>

    );
}

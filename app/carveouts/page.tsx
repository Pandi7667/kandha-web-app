import Link from "next/link"
const Carveouts = () => {

    return (
        <div id="/governmentServices" className="bg-[#f2f0f1]">
            <div className="line-gradient relative inset-x-0 bottom-0 w-full md:h-2 h-1 mb-5"></div>
            <div className="pt-5 pb-5">
                <div className="mt-14 flex flex-col md:text-justify text-left justify-center items-left w-[84%] max-w-[1400px] mx-auto gap-5 pb-5">
                     <span><b>SAP Carveouts:</b><br/>
                        We provide end-to-end SAP Carve-Out services to help organizations
                        successfully separate a defined portion of the business into a stand-alone,
                        compliant, and operable SAP landscape. Our approach minimizes risk, preserves
                        data integrity, and enables a smooth transition for the carved-out entity and the
                        remaining parent.
                    </span>
                    <span className="font-light"> </span>
                </div>
            </div>
        </div>
    )
}

export default Carveouts
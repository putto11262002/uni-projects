// import { IStaff } from "@nzbrush/lib";
import React from "react";
import { IStaff } from "../types/staff";

export default function StaffListItem({staff}: {staff: IStaff}) {
  return (
    <>


    <div className="flex items-center gap-6 shadow-sm border border-base-300 rounded-md py-3 px-4 flex-wrap md:flex-wrap">
      <div className="avatar placeholder">
        <div className="w-10 h-10 bg-base-200 text-neutral-700 rounded-full ">
          <span>J</span>
        </div>
      </div>
      <div className="">
        <p className="text-sm">Name</p>

        <p>{staff.firstName} {staff.lastName}</p>
      </div>

      <div className="w-full md:w-auto">
        <p className="text-sm">Email</p>
        <a href="mail:example@domain.com">{staff.email}</a>
      </div>

      <div className="grow w-full md:w-auto">
        <p className="text-sm">Type</p>
        <p>{staff.type}</p>
      </div>

      <div>
        <button className="btn btn-sm">Edit</button>
      </div>
    </div>
    </>
  );
}

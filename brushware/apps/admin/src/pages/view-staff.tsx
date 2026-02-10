import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../utils/api";

export default function ViewStaff() {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["staffs"], // Use an appropriate query key
    queryFn: async () => {
      const res = await api.get("/admin/staff"); // Replace with the correct API endpoint
      const data = res.data;
      return data;
    },
  });

  useEffect(() => {
    refetch();
  }, []);

  return (
    <>
      <div className="flex gap-x-3 mb-5 items-stretch flex-wrap md:flex-nowrap gap-y-3">
        <form className="grow flex gap-x-3">
          <div className="form-control">
            <label className="label text-sm">Name</label>
            <input className="input input-sm input-bordered" />
          </div>

          <div className="form-control">
            <label className="label text-sm">Type</label>
            <select className="select select-sm select-bordered">
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </form>

        <div className="grow"></div>

        <div className="flex items-end">
          <Link to={"add"}>
            {" "}
            <button className="btn btn-sm">Add </button>
          </Link>
        </div>
      </div>

      <div className="flex flex-col gap-y-6 w-[100%]">
        {isLoading ? (
          <div className="w-full flex justify-center">
            <span className="loading loading-spinner loading-md"></span>
          </div>
        ) : (
          data?.map(
            (
              staff: {
                firstName:
                  | string
                  | number
                  | boolean
                  | React.ReactElement<
                      any,
                      string | React.JSXElementConstructor<any>
                    >
                  | Iterable<React.ReactNode>
                  | React.ReactPortal
                  | null
                  | undefined;
                lastName:
                  | string
                  | number
                  | boolean
                  | React.ReactElement<
                      any,
                      string | React.JSXElementConstructor<any>
                    >
                  | Iterable<React.ReactNode>
                  | React.ReactPortal
                  | null
                  | undefined;
              },
              idx: React.Key | null | undefined
            ) => (
              <div key={idx} className="flex gap-x-2">
                <span className="text-lg">{staff.firstName}</span>
                <span className="text-lg">{staff.lastName}</span>
              </div>
            )
          )
        )}
      </div>

      <div className="mt-5">
        <div className="join">
          <button onClick={() => refetch()} className="join-item btn  btn-sm">
            Refresh
          </button>
        </div>
      </div>
    </>
  );
}

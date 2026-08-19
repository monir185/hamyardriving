import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import {
  getDevices,
  deleteDevice,
} from "../../../api/authApi";

import DeviceModal from "../../../components/DeviceModal";

export default function DeviceManager() {

  const [open, setOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  const [devices, setDevices] = useState([]);

  const loadDevices = async () => {

    try {

      setLoading(true);

      const res = await getDevices();

      setDevices(res.data);

    }

    catch {

      Swal.fire({

        icon: "error",

        title: "خطا در دریافت دستگاه‌ها",

      });

    }

    finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    if (open) {

      loadDevices();

    }

  }, [open]);

  const handleDelete = async (id) => {

    const result = await Swal.fire({

      title: "حذف دستگاه",

      text: "از حذف این دستگاه مطمئن هستید؟",

      icon: "warning",

      showCancelButton: true,

      confirmButtonText: "بله",

      cancelButtonText: "خیر",

    });

    if (!result.isConfirmed) return;

    try {

      await deleteDevice(id);

      setDevices((prev) =>
        prev.filter((d) => d.id !== id)
      );

      Swal.fire({

        icon: "success",

        title: "دستگاه حذف شد",

        timer: 1500,

        showConfirmButton: false,

      });

    }

    catch {

      Swal.fire({

        icon: "error",

        title: "خطا در حذف دستگاه",

      });

    }

  };

  return (
    <>
<div className="text-center">
      <button
        className="primary-btn mt-3"
        onClick={() => setOpen(true)}
      >
        مدیریت دستگاه‌ها
      </button>
</div>
      <DeviceModal

        open={open}

        loading={loading}

        devices={devices}

        onClose={() => setOpen(false)}

        onDelete={handleDelete}

      />

    </>
  );
}
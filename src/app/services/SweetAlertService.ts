import Swal from 'sweetalert2';

// Create reusable toast instance
const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: true,
});

const SweetAlertService = {
  // UNCHANGED: success function
  success(res: { message: string }) {
    Toast.fire({
      icon: 'success',
      iconColor: '#32CD32',
      title: res?.message || 'Success!',
    });
  },

  // UNCHANGED: info function
  info(res: { message: string }) {
    Toast.fire({
      icon: 'info',
      iconColor: '#007fff',
      title: res?.message || 'Info!',
    });
  },

  // ⚠️ Warning (NEW)
  warning(res: { message: string }) {
    Toast.fire({
      icon: 'warning',
      iconColor: '#f0ad4e', // orange-ish warning
      title: res?.message || 'Warning!',
    });
  },

  // UNCHANGED: failed function
  failed(res: { data: { message: string }, message: string }) {
    Toast.fire({
      icon: 'warning',
      iconColor: 'yellow',
      title: res?.data?.message || res?.message || 'Something went wrong!',
    });
  },

  // UNCHANGED: error function
  error(res: string) {
    Toast.fire({
      icon: 'error',
      iconColor: 'red',
      title: res || 'Error occurred!',
    });
  },

  // UPDATED: This function is now styled via globals.css and has the correct button order.
  confirm(title = "Are you sure, you want to delete?", text = "") {
    return Swal.fire({
      title: title,
      html: text.length > 0 ? `"${text}"` : '', // Displays the item name passed as the 'text' parameter
      icon: 'warning',

      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'No',

      // Use the custom classes that are defined in your globals.css
      buttonsStyling: false,
      customClass: {
        popup: 'swal-popup-custom',
        actions: 'swal-actions-custom',
        confirmButton: 'swal-confirm-button-custom',
        cancelButton: 'swal-cancel-button-custom',
        title: 'swal-title-custom',
        htmlContainer: 'swal-html-custom',
        icon: 'swal-icon-custom',
      },

      // KEY CHANGE: Reverses button order to "No" then "Yes"
      reverseButtons: true
    }).then((result) => result.isConfirmed);
  }
};

export default SweetAlertService;
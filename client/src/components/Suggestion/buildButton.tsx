export default function BuildButton({getRecomendedPcParts}) {
  return (
    <>
      <button onClick={()=>getRecomendedPcParts()} class="flex justify-center items-center bg-gray-900 hover:bg-gray-800 dark:hover:bg-gray-300 dark:bg-gray-200 px-4 py-2 rounded-md w-[256px] h-[40px] font-semibold text-white dark:hover:text-gray-800 dark:text-gray-900 transition duration-300 t">
        BUILD
      </button>
    </>
  );
}

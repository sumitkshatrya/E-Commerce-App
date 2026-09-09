const Title = ({ text1, text2, subText }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center my-4">
      <div className="inline-flex items-center gap-3">
        <span className="w-6 sm:w-10 h-[2px] bg-gradient-to-r from-gray-300 to-gray-800 dark:from-gray-700 dark:to-gray-100 rounded-full" />
        <h2 className="text-2xl sm:text-3xl lg:text-4xl tracking-tight text-gray-500 dark:text-gray-400 font-light">
          {text1}{' '}
          <span className="text-gray-900 dark:text-white font-semibold font-serif underline decoration-gray-300 dark:decoration-gray-700 underline-offset-4 decoration-2">
            {text2}
          </span>
        </h2>
        <span className="w-6 sm:w-10 h-[2px] bg-gradient-to-r from-gray-800 to-gray-300 dark:from-gray-100 dark:to-gray-700 rounded-full" />
      </div>
      {subText && (
        <p className="mt-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 max-w-md">
          {subText}
        </p>
      )}
    </div>
  );
};

export default Title;

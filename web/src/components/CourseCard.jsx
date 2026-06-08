import { Link } from 'react-router-dom';

function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      <img
        src={course.thumbnail || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400'}
        alt={course.title}
        className="w-full h-40 object-cover"
        onError={(e) => {
          e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400';
        }}
      />
      <div className="p-4">
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
          {course.category}
        </span>
        <h3 className="font-semibold text-gray-900 mt-2 text-sm line-clamp-2">{course.title}</h3>
        <p className="text-xs text-gray-500 mt-1">by {course.instructorName}</p>
        {course.duration && (
          <p className="text-xs text-gray-400 mt-1">{course.duration}</p>
        )}
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-gray-900">₹{course.price}</span>
          <Link
            to={`/courses/${course._id}`}
            className="text-sm bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;

export const handleReturnData = (type, data) =>{
    switch (type) {
      case 'Leave Accepted Notification' || 'Leave Rejected Notification':
        return <div>{data}</div>;
      case 'Salary Redy Notification':
        return 'bg-blue-100 text-blue-800';
      case 'Leave Order Notification':
        return 'bg-green-100 text-green-800';
      case 'New Pre Regesteration':
        return 'bg-yellow-100 text-yellow-800';
      case 'course':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-purple-100 text-purple-800';
    }
}
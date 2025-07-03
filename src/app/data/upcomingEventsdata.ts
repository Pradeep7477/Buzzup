import {
    BsCameraReels,
    BsCupHot
} from "react-icons/bs";

export const upComingEventsData = [
    {
        id: 'event-1',
        type: 'image',
        image: '/img/events_img_3.jpg',
        date: '13',
        month: 'March',
        tag: 'DJ Night',
        tagIcon: BsCupHot,
        iconStyle: 'badge badge-xs badge-danger',
        title: 'Learn Cook with Shree Patel',
        time: '10:30 AM To 14:40 PM'
    },
    {
        id: 'event-2',
        type: 'video',
        image: '/img/events_video_2.mp4',
        date: '5',
        month: 'May',
        tag: 'Nightlife',
        tagIcon: BsCupHot,
        iconStyle: 'badge badge-xs badge-success',
        title: 'Enjoy with Adobe Ceremony',
        time: '20:00 PM To 22:30 PM'
    },
    {
        id: 'event-3',
        type: 'video',
        image: '/img/events_video_1.mp4',
        date: '22',
        month: 'July',
        tag: 'Events',
        tagIcon: BsCameraReels,
        iconStyle: 'badge badge-xs badge-info',
        title: 'Summer Launch Preview',
        time: '18:00 PM To 20:00 PM'
    }
];

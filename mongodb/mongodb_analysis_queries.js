Windows PowerShell
Copyright (C) Microsoft Corporation. All rights reserved.

Install the latest PowerShell for new features and improvements! https://aka.ms/PSWindows

PS C:\Users\Ritesh> mongosh
Current Mongosh Log ID: 69ec9ef9dfc762b8ac2812d5
Connecting to:          mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.0.2
Using MongoDB:          7.0.2
Using Mongosh:          2.0.2
mongosh 2.8.2 is available for download: https://www.mongodb.com/try/download/shell

For mongosh info see: https://docs.mongodb.com/mongodb-shell/

------
   The server generated these startup warnings when booting
   2026-04-15T18:26:43.163+05:30: Access control is not enabled for the database. Read and write access to data and configuration is unrestricted
------

test> use nimbus_events
switched to db nimbus_events
nimbus_events> show collections

nimbus_events> load("D:\AccioJob\Task\RoaDoAI Task DB\RoaDoAI Task\nimbus_events.js")
Uncaught:
Error: ENOENT: no such file or directory, open 'D:\AccioJobTaskRoaDoAI Task DBRoaDoAI Task
imbus_events.js'
nimbus_events> load("D:/AccioJob/Task/RoaDoAI Task DB/RoaDoAI Task/nimbus_events.js")

Inserting user activity logs...
Inserted 51485 activity logs
Inserting NPS survey responses...
Inserted NPS responses
Inserting onboarding events...
Inserted onboarding events

=== NimbusAI Events Database Ready ===
Collections:
  user_activity_logs: 51485 docs
  nps_survey_responses: 3000 docs
  onboarding_events: 8000 docs

Known data quality issues (by design):
  - Mixed field naming: customer_id / customerId / customerID
  - Mixed types: customer_id as int vs string
  - Inconsistent timestamps: ISODate vs string formats
  - ~2% orphan records (user IDs not in SQL)
  - ~3% duplicate events
  - Missing fields in some documents
true
nimbus_events> show collections
nps_survey_responses
onboarding_events
user_activity_logs
nimbus_events>
(To exit, press Ctrl+C again or Ctrl+D or type .exit)
nimbus_events> db.user_activity_logs.findOne()
{
  _id: ObjectId("69eca003dfc762b8ac2812d6"),
  customer_id: 229,
  member_id: 410,
  timestamp: ISODate("2024-01-16T10:13:48.000Z"),
  event_type: 'form_submit',
  page_url: '/projects/1779',
  session_duration_sec: 2263,
  browser: 'Chrome',
  os: 'iOS 17',
  device_type: 'mobile',
  timezone: 'UTC',
  ip_address: '60.214.112.115'
}
nimbus_events> db.user_activity_logs.countDocuments()
51485
nimbus_events> db.user_activity_logs.aggregate([
... {
... $group:{
... _id:"$event_type",
... events:{$sum:1}
... }
... },
... {
... $sort:{events:-1}
... }
... ])
[
  { _id: 'feature_click', events: 3788 },
  { _id: 'comment', events: 3749 },
  { _id: 'settings_change', events: 3741 },
  { _id: 'share', events: 3729 },
  { _id: 'file_upload', events: 3687 },
  { _id: 'import', events: 3683 },
  { _id: 'search', events: 3681 },
  { _id: 'export', events: 3680 },
  { _id: 'form_submit', events: 3678 },
  { _id: 'dashboard_view', events: 3656 },
  { _id: 'page_view', events: 3655 },
  { _id: 'notification_click', events: 3591 },
  { _id: 'button_click', events: 3587 },
  { _id: 'report_generate', events: 3580 }
]
nimbus_events> db.user_activity_logs.aggregate([
... {
... $match:{
... feature:{$exists:true}
... }
... },
... {
... $group:{
... _id:"$feature",
... uses:{$sum:1}
... }
... },
... {
... $sort:{uses:-1}
... }
... ])
[
  { _id: 'gantt_charts', uses: 597 },
  { _id: 'guest_access', uses: 590 },
  { _id: 'time_tracking', uses: 587 },
  { _id: 'api_access', uses: 586 },
  { _id: 'bulk_import', uses: 578 },
  { _id: 'resource_mgmt', uses: 571 },
  { _id: 'advanced_reports', uses: 570 },
  { _id: 'audit_logs', uses: 568 },
  { _id: 'mobile_app', uses: 562 },
  { _id: 'sso_integration', uses: 557 },
  { _id: 'ai_task_suggest', uses: 555 },
  { _id: 'custom_workflows', uses: 546 },
  { _id: 'project_boards', uses: 508 }
]
nimbus_events> db.user_activity_logs.aggregate([
... {
... $group:{
... _id:{
... customer:"$customer_id",
... event:"$event_type",
... time:"$timestamp"
... },
... count:{$sum:1}
... }
... },
... {
... $match:{
... count:{$gt:1}
... }
... },
... {
... $limit:10
... }
... ])
[
  {
    _id: {
      customer: 328,
      event: 'dashboard_view',
      time: ISODate("2023-04-06T16:11:23.000Z")
    },
    count: 2
  },
  {
    _id: { customer: 19, event: 'export', time: '2024-02-09T19:25:08Z' },
    count: 2
  },
  { _id: { event: 'share', time: '2023-02-18T08:00:33Z' }, count: 2 },
  {
    _id: {
      customer: 997,
      event: 'export',
      time: ISODate("2025-04-25T21:04:09.000Z")
    },
    count: 2
  },
  {
    _id: {
      customer: 757,
      event: 'dashboard_view',
      time: '2024-04-09T16:22:49.000+00:00'
    },
    count: 2
  },
  {
    _id: {
      customer: 1170,
      event: 'button_click',
      time: ISODate("2024-02-23T19:40:29.000Z")
    },
    count: 2
  },
  {
    _id: { event: 'button_click', time: '07/26/2025 06:34:17' },
    count: 2
  },
  { _id: { event: 'comment', time: '05/31/2025 07:24:15' }, count: 2 },
  {
    _id: {
      customer: 536,
      event: 'button_click',
      time: ISODate("2023-03-03T13:05:13.000Z")
    },
    count: 2
  },
  { _id: { event: 'search', time: '06/19/2024 19:28:19' }, count: 2 }
]
nimbus_events> db.user_activity_logs.find(
... {customer_id:{$gt:9000}}
 ).limit(10)
[
  {
    _id: ObjectId("69eca004dfc762b8ac288991"),
    customer_id: 9001,
    member_id: 97297,
    timestamp: '2025-09-26T18:51:08.000+00:00',
    event_type: 'button_click',
    feature: 'time_tracking',
    page_url: '/billing',
    session_duration_sec: 896,
    browser: 'Edge',
    os: 'iOS 17',
    device_type: 'mobile',
    timezone: 'America/New_York'
  },
  {
    _id: ObjectId("69eca003dfc762b8ac281e77"),
    customer_id: 9004,
    member_id: 98482,
    timestamp: '2024-02-27T01:08:26.000+00:00',
    event_type: 'form_submit',
    page_url: '/api-docs',
    session_duration_sec: 1216,
    browser: 'Chrome',
    os: 'iOS 17',
    device_type: 'tablet',
    timezone: 'Australia/Sydney',
    ip_address: '59.10.172.1'
  },
  {
    _id: ObjectId("69eca003dfc762b8ac282ca1"),
    customer_id: 9004,
    member_id: 95652,
    timestamp: ISODate("2023-01-16T01:49:28.000Z"),
    event_type: 'feature_click',
    feature: 'bulk_import',
    page_url: '/dashboard',
    browser: 'Chrome',
    os: 'Windows 11',
    device_type: 'mobile',
    timezone: 'America/Sao_Paulo'
  },
  {
    _id: ObjectId("69eca004dfc762b8ac28bc54"),
    customer_id: 9006,
    member_id: 91888,
    timestamp: ISODate("2025-01-07T00:47:57.000Z"),
    event_type: 'file_upload',
    page_url: '/integrations',
    browser: 'Firefox',
    os: 'Windows 10',
    device_type: 'tablet',
    timezone: 'Australia/Sydney',
    referrer: 'email_campaign'
  },
  {
    _id: ObjectId("69eca004dfc762b8ac287752"),
    customer_id: 9007,
    member_id: 97962,
    timestamp: ISODate("2024-12-23T18:59:09.000Z"),
    event_type: 'file_upload',
    page_url: '/inbox',
    session_duration_sec: 1452,
    browser: 'Safari',
    os: 'Windows 10',
    device_type: 'desktop',
    timezone: 'America/New_York'
  },
  {
    _id: ObjectId("69eca003dfc762b8ac283622"),
    customer_id: 9008,
    member_id: 97402,
    timestamp: ISODate("2024-08-02T11:48:09.000Z"),
    event_type: 'page_view',
    page_url: '/inbox',
    session_duration_sec: 81,
    browser: 'Chrome',
    os: 'macOS 14',
    device_type: 'desktop',
    timezone: 'America/New_York',
    referrer: 'partner_link'
  },
  {
    _id: ObjectId("69eca004dfc762b8ac28a9f6"),
    customer_id: 9008,
    member_id: 93938,
    timestamp: ISODate("2025-05-14T05:45:26.000Z"),
    event_type: 'notification_click',
    page_url: '/team',
    timezone: 'America/Sao_Paulo',
    referrer: 'google'
  },
  {
    _id: ObjectId("69eca003dfc762b8ac2819ae"),
    customer_id: 9012,
    member_id: 91839,
    timestamp: '10/06/2024 12:49:03',
    event_type: 'dashboard_view',
    page_url: '/api-docs',
    session_duration_sec: 1860,
    browser: 'Firefox',
    os: 'macOS 14',
    device_type: 'desktop',
    timezone: 'Asia/Tokyo',
    ip_address: '182.60.209.183'
  },
  {
    _id: ObjectId("69eca004dfc762b8ac2869cd"),
    customer_id: 9015,
    member_id: 90054,
    timestamp: ISODate("2025-05-29T21:39:24.000Z"),
    event_type: 'share',
    page_url: '/settings',
    browser: 'Firefox',
    os: 'Windows 10',
    device_type: 'mobile',
    timezone: 'America/Los_Angeles'
  },
  {
    _id: ObjectId("69eca004dfc762b8ac287973"),
    customer_id: 9018,
    member_id: 95201,
    timestamp: ISODate("2025-07-16T16:11:43.000Z"),
    event_type: 'page_view',
    page_url: '/reports',
    session_duration_sec: 1538,
    browser: 'Firefox',
    os: 'Windows 11',
    device_type: 'mobile',
    timezone: 'Europe/London',
    ip_address: '99.112.10.106',
    referrer: ''
  }
]
nimbus_events> db.nps_survey_responses.findOne()
{
  _id: ObjectId("69eca005dfc762b8ac28dbf3"),
  customer_id: 524,
  member_id: 7887,
  survey_date: ISODate("2023-09-04T02:24:00.000Z"),
  nps_score: 9,
  category: 'promoter',
  feedback: 'Mobile app works great, can manage tasks on the go.',
  survey_channel: 'email',
  response_time_hours: 47.1
}
nimbus_events> db.nps_survey_responses.aggregate([
... {
... $group:{
... _id:"$category",
... responses:{$sum:1}
... }
... },
... {
... $sort:{responses:-1}
... }
... ])
[
  { _id: 'passive', responses: 1191 },
  { _id: 'detractor', responses: 1046 },
  { _id: 'promoter', responses: 763 }
]
nimbus_events> db.nps_survey_responses.aggregate([
... {
... $group:{
... _id:null,
... avg_nps:{$avg:"$nps_score"}
... }
... }
... ])
[ { _id: null, avg_nps: 6.839777081156392 } ]
nimbus_events> db.nps_survey_responses.aggregate([
... {
... $group:{
... _id:"$category",
... count:{$sum:1}
... }
... }
... ])
[
  { _id: 'promoter', count: 763 },
  { _id: 'detractor', count: 1046 },
  { _id: 'passive', count: 1191 }
]
nimbus_events> db.nps_survey_responses.find(
... {category:"detractor"},
... {feedback:1,_id:0}
... ).limit(10)
[
  { feedback: 'Admin settings are a nightmare to configure.' },
  { feedback: 'Switched from competitor and regret it honestly.' },
  { feedback: 'Way too expensive for what it offers.' },
  { feedback: 'Too slow, especially with large projects.' },
  { feedback: "Bugs everywhere. Feels like we're beta testing." },
  { feedback: "Bugs everywhere. Feels like we're beta testing." },
  { feedback: 'Lost data after an update. Very disappointed.' },
  { feedback: 'Lost data after an update. Very disappointed.' },
  { feedback: 'Switched from competitor and regret it honestly.' },
  { feedback: 'Support takes forever to respond to tickets.' }
]
nimbus_events> db.nps_survey_responses.find(
... {category:"promoter"},
... {feedback:1,_id:0}
... ).limit(10)
[
  { feedback: 'Mobile app works great, can manage tasks on the go.' },
  { feedback: 'Support team is incredibly responsive and helpful.' },
  {
    feedback: 'The API is well-documented and easy to integrate with.'
  },
  { feedback: 'Great product, easy to use. Team adopted it quickly.' },
  {
    feedback: "Best project management tool we've used. Highly recommend."
  },
  { feedback: 'Support team is incredibly responsive and helpful.' },
  { feedback: 'Great product, easy to use. Team adopted it quickly.' },
  {
    feedback: "Best project management tool we've used. Highly recommend."
  },
  {
    feedback: "Best project management tool we've used. Highly recommend."
  },
  { feedback: 'Custom workflows are a game changer for our process.' }
]
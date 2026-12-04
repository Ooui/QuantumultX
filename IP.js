if ($response.statusCode != 200) {
  $done(null);
}

var obj = JSON.parse($response.body);
var ip = Object.keys(obj).find(k => /[:.]/.test(k) && k !== 'status' && k !== 'query_time');
var d = obj[ip] || {};
var net = d.network || {};
var loc = d.location || {};
var det = d.detections || {};

var typeMap = {
  Hosting: '数据中心',
  Business: '商业',
  Residential: '住宅',
  Wireless: '移动网络',
  Education: '教育',
  Government: '政府'
};
var ipType = typeMap[net.type] || net.type || '未知';

// 标题：国家 + IP地址
var title = (loc.country_name || '') + ' ' + (ip || '');

// 副标题：类型 + 运营商
var subtitle = ipType + ' · ' + (net.provider || net.organisation || '');

var description = '国家:' + (loc.country_name || '') + '\n城市:' + (loc.city_name || '') + '\n地区:' + (loc.region_name || '') + '\n运营商:' + (net.provider || '') + '\n组织:' + (net.organisation || '') + '\n类型:' + ipType + '\n代理:' + det.proxy + ' VPN:' + det.vpn + ' Tor:' + det.tor + ' 机房:' + det.hosting + '\n风险分:' + det.risk;

$done({title, subtitle, ip, description});

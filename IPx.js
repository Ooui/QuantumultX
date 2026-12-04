if ($response.statusCode != 200) {
  $done(null);
}

var body = $response.body;
var obj = JSON.parse(body);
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

var title = loc.country_name + ' ' + ip;
var subtitle = ipType + ' ' + (net.provider || net.organisation || '');
var description = "国家" + ":" + loc.country_name + '\n' + "城市" + ":" + loc.city_name + '\n' + "运营商" + ":" + (net.provider || '') + '\n' + "类型" + ":" + ipType + '\n' + "代理" + ":" + det.proxy + '\n' + "风险分" + ":" + det.risk;

$done({title, subtitle, ip, description});

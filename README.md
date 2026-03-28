# Lagom WHMCS Template - Client-Side DoS Vulnerability

## **Vulnerabilities**

**Lagom WHMCS Client Theme** (rsstudio.net) ships vulnerable JavaScript libraries enabling **complete browser DoS**:

## **Affected Versions**
- Lagom WHMCS Theme: ≤ 2.4.2
- jQuery: 1.12.4 / 2.1.1  
- DataTables: 1.10.12

## **Demo**

1. Clone repo
2. Open `demo.js`
3. Execute console PoC

## **Console PoC**

### **DataTables Memory DoS (10s Crash)**
```js
for(let i=0;i<1e6;i++) $('#body').DataTable({data:[Array(100).fill('A'.repeat(100))]});
```

## **Vendor**

- **RS Studio**: rsstudio.net  
- **Marketplace**: [WHMCS Product 7405](https://marketplace.whmcs.com/product/7405-lagom-whmcs-website-cms-bundle)

## **Author**

**S4nnty** - Cybersecurity Researcher  
[s4nnty@wearehackerone.com]




1. getElementById, getElementsByClassName, querySelector, querySelectorAll পার্থক্য কী?
Answer:
1	getElementById → একটাই জিনিস আনে (id দিয়ে)।
2	getElementsByClassName → অনেক জিনিস আনে (class দিয়ে)।
3	querySelector → প্রথম যে জিনিসটা মিলে, সেটা আনে (CSS selector দিয়ে)।
4	querySelectorAll → সব মিলে যাওয়া জিনিস আনে (CSS selector দিয়ে)।


2. নতুন element বানানো আর বসানো কিভাবে?
Answer:
let p = document.createElement("p");  
p.innerText = "Hello";                
document.body.appendChild(p);         

3. Event Bubbling কী?
Answer:
ভেতরের element এ click করলে event বাইরের দিকেও চলে যায়।


4. Event Delegation কী?
Answer:
বাইরের element এ event বসিয়ে রাখি → ভেতরের সব element এর click সেখান থেকে ধরা যায়।
👉 এতে কোড কম হয়, সহজ হয়।

5. preventDefault() vs stopPropagation()
Answer:
•	preventDefault() → default কাজ বন্ধ করে (যেমন link এ click করলে আর অন্য পেজে যাবে না)।
•	stopPropagation() → event আর উপরে যাবে না (parent এ যাবে না)।

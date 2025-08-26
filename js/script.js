window.addEventListener('DOMContentLoaded', function () {
    const formulas = document.querySelectorAll('formula');
    const inputs = document.querySelectorAll('input');
  
    function calculate() {
      formulas.forEach(formula => {
        const expr = formula.getAttribute('evaluator');
        const vars = (expr.match(/[a-zA-Z_]\w*/g) || []);
        let scope = {};
  
        let ok = true;
  
        vars.forEach(id => {
          const el = document.getElementById(id);
          if (el) {
            let val = parseFloat(el.value);
            if (isNaN(val)) val = 0;
            scope[id] = val;
          } else {
            ok = false;
          }
        });
  
        if (!ok) {
          formula.textContent = "Invalid Formula";
          return;
        }
  
        try {
          const args = vars.map(v => scope[v]);
          const func = new Function(...vars, `return ${expr}`);
          const result = func(...args);
          formula.textContent = isNaN(result) ? "Invalid Formula" : result;
        } catch (e) {
          formula.textContent = "Invalid Formula";
        }
      });
    }
  
    inputs.forEach(input => {
      input.addEventListener('input', calculate);
    });
  
    calculate(); 
  });
  
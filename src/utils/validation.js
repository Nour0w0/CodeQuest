export function validateChallenge(challenge, code) {
  if (!challenge.validation) {
    return { success: false, message: 'No validation criteria found for this challenge.' };
  }

  const { type, checks } = challenge.validation;

  if (type === 'dom') {
    return validateDOM(code, checks);
  } else if (type === 'css') {
    return validateCSS(code, checks);
  } else if (type === 'js') {
    return validateJS(code, checks);
  }

  return { success: false, message: 'Unknown validation type.' };
}

function validateDOM(code, checks) {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(code.html, 'text/html');

    for (const check of checks) {
      const elements = doc.querySelectorAll(check.selector);

      if (check.exists && elements.length === 0) {
        return {
          success: false,
          message: `Missing element: \`${check.selector}\`. Make sure to add this element to your HTML.`
        };
      }

      if (check.minCount && elements.length < check.minCount) {
        return {
          success: false,
          message: `Not enough \`${check.selector}\` elements. Found ${elements.length}, but need at least ${check.minCount}.`
        };
      }

      if (check.text) {
        const hasText = Array.from(elements).some(
          el => el.textContent.trim() === check.text
        );
        if (!hasText) {
          const actualText = elements.length > 0 ? elements[0].textContent.trim() : '(none)';
          return {
            success: false,
            message: `Wrong text in \`${check.selector}\`. Expected "${check.text}" but found "${actualText}".`
          };
        }
      }

      if (check.attribute) {
        const hasAttr = Array.from(elements).some(
          el => el.hasAttribute(check.attribute)
        );
        if (!hasAttr) {
          return {
            success: false,
            message: `Missing attribute \`${check.attribute}\` on \`${check.selector}\` element.`
          };
        }
      }
    }

    return { success: true, message: '🎉 Perfect! All HTML requirements met!' };
  } catch (error) {
    console.error('DOM validation error:', error);
    return {
      success: false,
      message: 'There seems to be a syntax error in your HTML. Check that all tags are properly closed.'
    };
  }
}

function validateCSS(code, checks) {
  try {
    const cssText = code.css.toLowerCase().replace(/\s+/g, ' ');

    for (const check of checks) {
      const selectorPattern = check.selector.replace('.', '\\.').replace('#', '\\#');
      const regex = new RegExp(`${selectorPattern}\\s*{[^}]*${check.property}\\s*:`, 'i');

      if (check.exists && !regex.test(cssText)) {
        return {
          success: false,
          message: `Missing CSS property: \`${check.property}\` for selector \`${check.selector}\`. Add this property to your CSS.`
        };
      }

      if (check.value) {
        const valueRegex = new RegExp(
          `${selectorPattern}\\s*{[^}]*${check.property}\\s*:\\s*${check.value}`,
          'i'
        );
        if (!valueRegex.test(cssText)) {
          return {
            success: false,
            message: `Incorrect value for \`${check.property}\` on \`${check.selector}\`. Expected \`${check.value}\`.`
          };
        }
      }
    }

    return { success: true, message: '🎨 Excellent! Your CSS styling is perfect!' };
  } catch (error) {
    console.error('CSS validation error:', error);
    return {
      success: false,
      message: 'There seems to be a syntax error in your CSS. Check for missing semicolons or curly braces.'
    };
  }
}

function validateJS(code, checks) {
  try {
    const jsText = code.js.toLowerCase();

    for (const check of checks) {
      if (check.type === 'includes') {
        if (!jsText.includes(check.value.toLowerCase())) {
          return {
            success: false,
            message: `Missing required code: \`${check.value}\`. Make sure to use this in your JavaScript.`
          };
        }
      }
    }

    return { success: true, message: '⚡ Amazing! Your JavaScript code works perfectly!' };
  } catch (error) {
    console.error('JS validation error:', error);
    return {
      success: false,
      message: 'There seems to be a syntax error in your JavaScript. Check for missing parentheses or semicolons.'
    };
  }
}

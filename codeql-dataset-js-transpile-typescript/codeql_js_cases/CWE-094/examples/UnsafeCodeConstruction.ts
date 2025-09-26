//{fact rule=code-injection@v1.0 defects=1}

export function unsafeDeserialize(value: any) {
  return eval(`(${value})`);
}

//{/fact}

//{fact rule=code-injection@v1.0 defects=1}

export function unsafeGetter(obj: any, path: any) {
    return eval(`obj.${path}`);
}

//{/fact}

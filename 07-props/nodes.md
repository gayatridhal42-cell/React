# React Props

- In React `Props` means properties.
- They are basically used to pass data from parent compmonent to child component.


 ## Characterstics

- ReadOnly
- From parent to child
- Uni-directional
- Props can pass anything(numbers,string,array,object...)

## Prop drilling

prop drilling happenes when props are passed through many intermidiate component just to reach a deeply needed child.


```js

    App
    |
    Parent
    |
    child

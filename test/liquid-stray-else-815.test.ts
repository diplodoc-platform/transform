import conditions from '../src/transform/liquid/conditions';

test('stray {% else %} does not crash (diplodoc-platform/transform#815)', () => {
    expect(conditions('{% else %}', {}, {sourceMap: {}})).toEqual('{% else %}');
});

test('stray {% elsif %} does not crash', () => {
    expect(conditions('{% elsif true %}', {}, {sourceMap: {}})).toEqual('{% elsif true %}');
});

test('stray {% endif %} does not crash', () => {
    expect(conditions('{% endif %}', {}, {sourceMap: {}})).toEqual('{% endif %}');
});

test('text around a stray {% else %} is preserved', () => {
    expect(conditions('Before {% else %} after', {}, {sourceMap: {}})).toEqual(
        'Before {% else %} after',
    );
});

test('a valid if/else/endif block still works', () => {
    expect(conditions('{% if true %}yes{% else %}no{% endif %}', {}, {sourceMap: {}})).toEqual(
        'yes',
    );
});

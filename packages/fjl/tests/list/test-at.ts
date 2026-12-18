import {alphabetArray, alphabetString, expectEqual} from "../helpers";
import {at, length} from "../../src";

describe('#at', () => {
  // @todo tabelize messages in tests
  it('should return an item at a given key/index.', () => {
    [alphabetString, alphabetArray].forEach(subject => {
      const subjectLastInd = length(subject) - 1;
      expectEqual(at(subject, 0), subject[0]);
      expectEqual(at(subject, 5), subject[5]);
      expectEqual(at(subject, subjectLastInd), subject[subjectLastInd]);
    });
  });
  it('should return `undefined` when list has no length.', () => {
    expectEqual(at('', 0), undefined);
    expectEqual(at([], 0), undefined);
  });
  it('should return `undefined` when the index is out of range.', () => {
    expectEqual(at(['a', 'b'], 2), undefined);
    expectEqual(at(['a', 'b'], -3), undefined);
  });
  it('should count from the end for a negative index.', () => {
    expectEqual(at(['a', 'b', 'c'], -1), 'c');
  });
});

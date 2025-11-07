var isSubtree = function (root, subRoot) {
  const treesEqual = function treesEqual(root1, root2) {
    if (!root1 || !root2) {
      if (root1 === null && root2 === null) return true;
      return false;
    }

    return (
      root1.val === root2.val &&
      treesEqual(root1.left, root2.left) &&
      treesEqual(root1.right, root2.right)
    );
  };

  if (!subRoot) return true;
  if (!root) return false;

  const queue = [root];
  let cNode;
  while ((cNode = queue.shift())) {
    if (cNode.val === subRoot.val && treesEqual(cNode, subRoot)) {
      return true;
    }

    if (cNode.left) queue.push(cNode.left);
    if (cNode.right) queue.push(cNode.right);
  }

  return false;
};

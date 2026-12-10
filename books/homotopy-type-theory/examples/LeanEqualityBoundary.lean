namespace LeanEqualityBoundary

def swapBool (b : Bool) : Bool := !b

theorem swapBool_involutive (b : Bool) : swapBool (swapBool b) = b := by
  cases b <;> rfl

theorem castBool_eq_id (p : Bool = Bool) : cast p = @id Bool := by
  have hp : p = rfl := Subsingleton.elim p rfl
  cases hp
  rfl

theorem swapBool_not_cast (p : Bool = Bool) : cast p ≠ swapBool := by
  intro h
  have hfalse : false = true :=
    congrFun ((castBool_eq_id p).symm.trans h) false
  cases hfalse

#print axioms swapBool_involutive
#print axioms swapBool_not_cast

end LeanEqualityBoundary
